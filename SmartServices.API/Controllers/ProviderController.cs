using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using SmartService.Infrastructure.Data;
using SmartService.Domain.Entities;
using SmartService.Application.DTOs;
using System.Security.Claims;


namespace SmartServices.API.Controllers
{

        [Authorize]


        [ApiController]
        [Route("api/[controller]")]
        public class ProviderController : ControllerBase
        {
            private readonly AppDbContext _context;

            public ProviderController(AppDbContext context)
            {
                _context = context;
            }

            [Authorize(Roles = "Provider")]
            [HttpGet("dashboard")]
            public async Task<IActionResult> ProviderDashboard()
            {
                var providerId = int.Parse(
                    User.FindFirst(ClaimTypes.NameIdentifier)!.Value );

                var totalServices = await _context.Service
                    .CountAsync(s =>
                    s.Providerid == providerId);

                var pendingBookings = await _context.Booking .CountAsync(b =>
                b.Service.Providerid == providerId &&
                b.Status == "Pending");

                var completedBookings = await _context.Booking.CountAsync(b =>
                b.Service.Providerid == providerId &&
                b.Status == "Completed");

                var cancelledBookings = await _context.Booking.CountAsync(b =>
                b.Service.Providerid == providerId &&
                b.Status == "Cancelled");
            var now = DateTime.Now;

            // Total Earnings
            var totalEarnings = await _context.Booking
                .Where(b =>
                    b.Service.Providerid == providerId &&
                    b.PaymentStatus == "Paid")
                .SumAsync(b =>
                    (decimal?)b.ProviderAmount) ?? 0;

            // Monthly Earnings
            var monthlyEarnings = await _context.Booking
                .Where(b =>
                    b.Service.Providerid == providerId &&
                    b.PaymentStatus == "Paid" &&
                    b.PaymentDate.HasValue &&
                    b.PaymentDate.Value.Month == now.Month &&
                    b.PaymentDate.Value.Year == now.Year)
                .SumAsync(b =>
                    (decimal?)b.ProviderAmount) ?? 0;

            // Today's Earnings
            var today = DateTime.Today;

            var todayEarnings = await _context.Booking
                .Where(b =>
                    b.Service.Providerid == providerId &&
                    b.PaymentStatus == "Paid" &&
                    b.PaymentDate.HasValue &&
                    b.PaymentDate.Value.Date == today)
                .SumAsync(b =>
                    (decimal?)b.ProviderAmount) ?? 0;

            return Ok(new
                {
                    totalServices,
                    pendingBookings,
                    completedBookings,
                    cancelledBookings,
                    totalEarnings,
                    monthlyEarnings,
                    todayEarnings
                });

            }
        }
}
