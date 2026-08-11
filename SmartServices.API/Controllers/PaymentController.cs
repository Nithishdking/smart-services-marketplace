using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SmartService.Application.DTOs;
using SmartService.Domain.Entities;
using SmartService.Infrastructure.Data;
using System.Security.Claims;

namespace SmartServices.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class PaymentController : ControllerBase
    {
        private readonly AppDbContext _context;

        public PaymentController(AppDbContext context)
        {
            _context = context;
        }

        [Authorize(Roles = "User")]
        [HttpPost("pay")]
        public async Task<IActionResult> Pay(PaymentDto dto)
        {
            
            var userId = int.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value
            );

            
            var booking = await _context.Booking
                .Include(b => b.Service)
                .FirstOrDefaultAsync(b =>
                    b.Id == dto.BookingId &&
                    b.UserId == userId);

            if (booking == null)
                return NotFound("Booking not found.");

            // Step 3: Check Status
            if (booking.Status != "Waiting for Payment")
            {
                return BadRequest(
                    "This booking is not waiting for payment."
                );
            }

            // Step 4: Calculate Amounts
            booking.ServicePrice = booking.Service.Price;

            booking.PlatformCommission =
                booking.Service.Price * 0.10m;

            booking.ProviderAmount =
                booking.Service.Price -
                booking.PlatformCommission;

            // Step 5: Payment Details
            booking.PaymentStatus = "Paid";

            booking.PaymentDate = DateTime.Now;

            booking.PaymentId =
                Guid.NewGuid().ToString();

            // Step 6: Update Booking Status
            booking.Status = "Approved";

            // Step 7: Notification
            _context.Notifications.Add(
                new Notification
                {
                    UserId = booking.Service.Providerid,

                    ServiceId = booking.ServiceId,

                    BookingId = booking.Id,

                    Title = "Payment Received",

                    Message =
                        $"Payment has been received for {booking.Service.Title}. The booking is now confirmed.",

                    CreatedAt = DateTime.Now
                });

            await _context.SaveChangesAsync();

            return Ok(new
            {
                Message = "Payment Successful",

                booking.ServicePrice,

                booking.PlatformCommission,

                booking.ProviderAmount,

                booking.PaymentStatus
            });
        }

        [Authorize(Roles = "User")]
        [HttpGet("history")]
        public async Task<IActionResult> GetPaymentHistory()
        {
            var userId = int.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value
            );

            var payments = await _context.Booking
                .Include(b => b.Service)
                .Where(b =>
                    b.UserId == userId &&
                    b.PaymentStatus == "Paid")
                .OrderByDescending(b => b.PaymentDate)
                .Select(b => new
                {
                    b.Id,

                    ServiceName = b.Service.Title,

                    Amount = b.ServicePrice,

                    PaymentDate = b.PaymentDate,

                    PaymentId = b.PaymentId,

                    Status = b.PaymentStatus
                })
                .ToListAsync();

            return Ok(payments);
        }

        [Authorize(Roles = "Provider")]
        [HttpGet("provider-earnings")]
        public async Task<IActionResult> GetProviderEarnings()
        {
            var providerId = int.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value
            );

            var today = DateTime.Today;
            var now = DateTime.Now;

            // Total Earnings
            var totalEarnings = await _context.Booking
                .Where(b =>
                    b.Service.Providerid == providerId &&
                    b.PaymentStatus == "Paid")
                .SumAsync(b =>
                    (decimal?)b.ProviderAmount) ?? 0;

            // Today's Earnings
            var todayEarnings = await _context.Booking
                .Where(b =>
                    b.Service.Providerid == providerId &&
                    b.PaymentStatus == "Paid" &&
                    b.PaymentDate.HasValue &&
                    b.PaymentDate.Value.Date == today)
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

            // Recent Earnings
            var recentEarnings = await _context.Booking
                .Where(b =>
                    b.Service.Providerid == providerId &&
                    b.PaymentStatus == "Paid")
                .OrderByDescending(b => b.PaymentDate)
                .Take(10)
                .Select(b => new
                {
                    BookingId = b.Id,
                    CustomerName = b.User.Name,
                    ServiceName = b.Service.Title,
                    Amount = b.ProviderAmount,
                    PaymentDate = b.PaymentDate,
                    PaymentId = b.PaymentId
                })
                .ToListAsync();

            return Ok(new
            {
                totalEarnings,
                todayEarnings,
                monthlyEarnings,
                recentEarnings
            });
        }
    }
}