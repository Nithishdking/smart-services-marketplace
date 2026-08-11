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
    public class BookingController : ControllerBase
    {
        private readonly AppDbContext _context;

        public BookingController(AppDbContext context)
        {
            _context = context;
        }

        [Authorize(Roles = "User")]
        [HttpPost("create")]
        public async Task<IActionResult> CreateBooking(BookingDto dto)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier).Value);

            var service = await _context.Service.FindAsync(dto.ServiceId);

            if (service == null)
                return NotFound("Service Not Found");

            var booking = new Booking
            {
                UserId = userId,
                ServiceId = dto.ServiceId,
                BookingDate = DateTime.Now,
                Address = dto.Address,
                Notes = dto.Notes,
                AppointmentDate = dto.AppointmentDate,
                Status = "Pending"
            };

            _context.Booking.Add(booking);

            await _context.SaveChangesAsync();

            _context.Notifications.Add(
                new Notification
                {
                    UserId = service.Providerid,
                    ServiceId = service.Id,
                    BookingId = booking.Id,

                    Title = "New Booking Request",

                    Message =
                        $"A new booking request has been received for {service.Title}",

                    CreatedAt = DateTime.Now
                }
            );

            await _context.SaveChangesAsync();

            return Ok("Booking created successfully");

        }

        [Authorize (Roles = "User")]
        [HttpGet("my-bookings")]
        public async Task<IActionResult> GetMyBookings()
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier).Value);

            var booking = await _context.Booking
                .Include(b => b.Service)
                .Where(b => b.UserId == userId)
                .Select(b => new
                {
                    id = b.Id,

                    serviceName = b.Service.Title,

                    providerPhone = _context.Users
                        .Where(u => u.Id == b.Service.Providerid)
                        .Select(u => u.PhoneNumber)
                        .FirstOrDefault(),

                    bookingDate = b.BookingDate,

                    appointmentDate = b.AppointmentDate,

                    address = b.Address,

                    notes = b.Notes,

                    status = b.Status,

                    price = b.Service.Price,

                    paymentStatus = b.PaymentStatus
                })
                .OrderByDescending(b => b.bookingDate)
                .ToListAsync();
            return Ok(booking);
        }

        [Authorize(Roles = "Provider")]
        [HttpGet("provider-bookings")]
        public async Task<IActionResult> GetProviderBooking()
        {
            var providerId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier).Value);

            var bookings = await _context.Booking
                .Include(b => b.Service)
                .Where(b => b.Service.Providerid == providerId &&
                (
                        b.Status == "Pending" ||
                        b.Status == "Waiting for Payment" ||
                        b.Status == "Approved" ||
                        b.Status == "Waiting for Confirmation"
                )) 
                .Select(b => new
                {
                    id = b.Id,
                    serviceName = b.Service.Title,
                    customerName = b.User.Name,
                    customerPhone = b.User.PhoneNumber,
                    customerAddress = b.Address,
                    notes = b.Notes,
                    
                    bookingDate = b.BookingDate,
                    appointmentDate = b.AppointmentDate,

                    status = b.Status
                })
                .OrderByDescending(b => b.bookingDate)
                .ToListAsync();

            return Ok(bookings);
        }

        [Authorize(Roles = "Provider")]
        [HttpGet("booking-history")]
        public async Task<IActionResult> BookingHistory()
        {
            var providerId = int.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value
            );

            var bookings = await _context.Booking
                .Include(b => b.User)
                .Include(b => b.Service)
                .Where(b =>
                    b.Service.Providerid == providerId &&
                    (
                        b.Status == "Completed" ||
                        b.Status == "Rejected" ||
                        b.Status == "Cancelled"
                    )
                )
                .Select(b => new
                {
                    id = b.Id,

                    serviceName = b.Service.Title,

                    customerName = b.User.Name,

                    customerPhone = b.User.PhoneNumber,

                    address = b.Address,

                    appointmentDate = b.AppointmentDate,

                    approvedAt = b.ApprovedAt,

                    rejectedAt = b.RejectedAt,

                    completedAt = b.CompletedAt,

                    rejectionReason = b.RejectionReason,

                    cancellationReason = b.CancellationReason,

                    cancellationCharge = b.CancellationCharge,

                    status = b.Status
                })
                .ToListAsync();

            return Ok(bookings);
        }

        [Authorize(Roles = "Provider")]
        [HttpPut("approve/{id}")]
        public async Task<IActionResult> ApproveBooking(int id)
        {
            var booking = await _context.Booking
                .Include(b => b.Service)
                .FirstOrDefaultAsync(b => b.Id == id);

            if (booking == null)
                return NotFound();

            var providerId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier).Value);

            if (booking.Service.Providerid != providerId)
                return Forbid();

            booking.Status = "Waiting for Payment";
            booking.ApprovedAt = DateTime.Now;

            _context.Notifications.Add(
                new Notification
                {
                    UserId = booking.UserId,

                    ServiceId = booking.ServiceId,

                    BookingId = booking.Id,

                    Title = "Waiting for Payment",

                    Message =
                        $"Your booking for {booking.Service.Title} has been accepted by the provider. Please complete the payment to confirm your booking.",

                    CreatedAt = DateTime.Now
                }
            );

            await _context.SaveChangesAsync();

            return Ok("Booking approved");

        }

        [Authorize(Roles = "Provider")]
        [HttpPut("reject/{id}")]
        public async Task<IActionResult> RejectBooking(int id, RejectionDTO dto)
        {
            var booking = await _context.Booking
                .Include(b => b.Service)
                .FirstOrDefaultAsync(b => b.Id == id);

            if (booking == null)
                return NotFound();

            var providerId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier).Value);

            if (booking.Service.Providerid != providerId)
                return Forbid();

            booking.Status = "Rejected";
            booking.RejectedAt = DateTime.Now;
            booking.RejectionReason = dto.RejectionReason;

            _context.Notifications.Add(
                new Notification
                {
                    UserId = booking.UserId,

                    ServiceId = booking.ServiceId,

                    BookingId = booking.Id,

                    Title = "Booking Rejected",

                    Message =
                        $"Your booking for {booking.Service.Title} was rejected. Reason: {dto.RejectionReason}",

                    CreatedAt = DateTime.Now
                }
            );
            await _context.SaveChangesAsync();

            return Ok("Booking rejected");

        }

        [Authorize(Roles = "Provider")]
        [HttpPut("complete/{id}")]
        public async Task<IActionResult> CompleteBooking(int id)
        {
            var booking = await _context.Booking
                .Include(b => b.Service)
                .FirstOrDefaultAsync(b => b.Id == id);

            if (booking == null)
                return NotFound();

            var providerId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier).Value);

            if (booking.Service.Providerid != providerId)
                return Forbid();

            if (DateTime.Now < booking.AppointmentDate)
            {
                return BadRequest(
                    $"Service cannot be completed before the appointment date ({booking.AppointmentDate:dd-MMM-yyyy hh:mm tt})"
                );
            }

            if (booking.Status != "Approved")
            {
                return BadRequest(
                    $"Booking is currently in '{booking.Status}' status"
                );
            }
            booking.Status = "Waiting for Confirmation";

            _context.Notifications.Add(
                new Notification
                {
                    UserId = booking.UserId,

                    ServiceId = booking.ServiceId,

                    BookingId = booking.Id,

                    Title = "Service Completed",

                    Message =
                        $"{booking.Service.Title} has been marked as completed. Please confirm completion.",

                    CreatedAt = DateTime.Now
                }
            );
            await _context.SaveChangesAsync();

            return Ok("Verification sent to user");
        }

        [Authorize (Roles = "Provider")]
        [HttpPost("update-status")]
        public IActionResult UpdateStatus(UpdateStatusDto dto)
        {
            var booking = _context.Booking.FirstOrDefault(b => b.Id == dto.BookingId);

            if (booking == null)
                return NotFound();

            booking.Status = dto.Status;

            _context.SaveChanges();

            return Ok("Status Updated");
        }

        [Authorize(Roles = "User")]
        [HttpPut("cancel/{id}")]
        public async Task<IActionResult> CancelBooking(int id, CancelBookingDto dto)
        {
            var userId = int.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value
            );

            var booking = await _context.Booking
                .Include(b => b.Service)
                .FirstOrDefaultAsync(
                    b => b.Id == id &&
                         b.UserId == userId);

            if (booking == null)
                return NotFound();

            if (booking.Status == "Completed")
            {
                return BadRequest(
                    "Completed booking cannot be cancelled"
                );
            }

            decimal charge = 0;

            if (booking.Status == "Approved")
            {
                charge = booking.Service.Price * 0.10m;
            }

            booking.Status = "Cancelled";

            booking.CancelledAt = DateTime.Now;

            booking.CancellationCharge = charge;

            booking.CancellationReason = dto.CancellationReason;

            _context.Notifications.Add(
                new Notification
                {
                    UserId = booking.Service.Providerid,

                    ServiceId = booking.ServiceId,

                    BookingId = booking.Id,

                    Title = "Booking Cancelled",

                    Message =
                        $"A booking for {booking.Service.Title} has been cancelled.",

                    CreatedAt = DateTime.Now,
                }
            );

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Booking Cancelled",
                cancellationCharge = charge
            });
        }

        [Authorize(Roles = "User")]
        [HttpPut("confirm-complete/{id}")]

        public async Task<IActionResult> ConfirmCompletion(int id, ConfirmCompletionDto dto) 
        {
            var userId = int.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value
            );

            var booking = await _context.Booking
                .Include(b => b.Service)
                .FirstOrDefaultAsync(
                    b => b.Id == id &&
                    b.UserId == userId
                );

            if( booking == null) return NotFound();

            if(booking.Status != "Waiting for Confirmation")
            {
                return BadRequest("Booking is not waiting for confirmation");
            }

            booking.Status = "Completed";

            booking.CompletedAt = DateTime.Now;

            var review = new Review
            {
                BookingId = booking.Id,

                UserId = userId,

                ProviderId = booking.Service.Providerid,

                ServiceId = booking.ServiceId,

                Rating = dto.Rating,

                ReviewText = dto.ReviewText,

                TipAmount = dto.TipAmount,

                CreatedAt = DateTime.Now
            };

            _context.Reviews.Add(review);

            _context.Notifications.Add(
                new Notification
                {
                    UserId = booking.Service.Providerid,

                    ServiceId = booking.ServiceId,

                    BookingId = booking.Id,

                    Title = "New Review Received",

                    Message =
                        $"You received a {dto.Rating}-star review for {booking.Service.Title}",

                    CreatedAt= DateTime.Now
                }
            );

            await _context.SaveChangesAsync();

            return Ok("Service Completed Successfully");

        }

        [Authorize(Roles = "Provider")]
        [HttpGet("user-reviews")]
        public async Task<IActionResult> UserReview()
        {
            var providerid = int.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value
            );

            var reviews = await _context.Reviews
                .Include(r => r.User)
                .Include(r => r.Service)
                .Where(r => r.ProviderId == providerid)
                .Select(r => new
                {
                    id = r.Id,
                    customerName = r.User.Name,
                    serviceName = r.Service.Title,
                    rating = r.Rating,
                    reviewText = r.ReviewText,
                    tipAmount = r.TipAmount,
                    createdAt = r.CreatedAt

                })
                .OrderByDescending(r => r.createdAt)
                .ToListAsync();

            return Ok(reviews);

        }

    }
}
