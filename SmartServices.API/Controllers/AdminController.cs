using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SmartService.Application.DTOs;
using SmartService.Domain.Entities;
using SmartService.Domain.Enums;
using SmartService.Infrastructure.Data;

namespace SmartServices.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles = "Admin")]
    public class AdminController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AdminController (AppDbContext context)
        {
            _context = context;
        }

        [HttpGet("dashboard")]
        public async Task<IActionResult> GetDashboard()
        {
            var bookings = await _context.Booking
                .Include(b => b.User)
                .Include(b => b.Service)
                    .ThenInclude(s => s.Provider)
                 .Include(b => b.Review)
                .ToListAsync();

            var users = await _context.Users
                .ToListAsync();

            var services = await _context.Service
                .ToListAsync();


            // =========================
            // KPI
            // =========================

            var dashboard = new AdminDashboardDto
            {
                TotalUsers = users.Count(u => u.Role == UserRole.User),

                TotalProviders = users.Count(u => u.Role == UserRole.Provider),

                TotalServices = services.Count,

                TotalBookings = bookings.Count,

                CompletedBookings = bookings.Count(b =>
                    b.Status == "Completed"),

                CancelledBookings = bookings.Count(b =>
                    b.Status == "Cancelled"),

                PendingBookings = bookings.Count(b =>
                    b.Status == "Pending"),

                ApprovedBookings = bookings.Count(b =>
                    b.Status == "Approved"),

                TotalReviews = bookings.Count(b =>
                    b.Review != null),

                PlatformRevenue = bookings
                    .Where(b => b.Status == "Completed")
                    .Sum(b => b.PlatformCommission)
            };


            // =========================
            // MONTHLY REVENUE
            // =========================

            dashboard.MonthlyRevenue = bookings

                .Where(b =>
                    b.Status == "Completed")

                .GroupBy(b => new
                {
                    b.BookingDate.Year,
                    b.BookingDate.Month
                })

                .OrderBy(x => x.Key.Year)
                .ThenBy(x => x.Key.Month)

                .Select(x => new MonthlyRevenueDto
                {
                    Month = new DateTime(
                        x.Key.Year,
                        x.Key.Month,
                        1
                    ).ToString("MMM yyyy"),

                    Revenue = x.Sum(b => b.PlatformCommission)
                })

                .ToList();


            // =========================
            // MONTHLY BOOKINGS
            // =========================

            dashboard.MonthlyBookings = bookings

                .GroupBy(b => new
                {
                    b.BookingDate.Year,
                    b.BookingDate.Month
                })

                .OrderBy(x => x.Key.Year)
                .ThenBy(x => x.Key.Month)

                .Select(x => new MonthlyBookingDto
                {
                    Month = new DateTime(
                        x.Key.Year,
                        x.Key.Month,
                        1
                    ).ToString("MMM yyyy"),

                    Bookings = x.Count()
                })

                .ToList();


            // =========================
            // BOOKING STATUS
            // =========================

            dashboard.BookingStatus = bookings

                .GroupBy(b => b.Status)

                .Select(x => new BookingStatusDto
                {
                    Status = x.Key,

                    Count = x.Count()
                })

                .ToList();


            // =========================
            // TOP SERVICES
            // =========================

            dashboard.TopServices = bookings

                .Where(b => b.Status == "Completed")

                .GroupBy(b => new
                {
                    b.ServiceId,
                    b.Service.Title
                })

                .Select(x => new TopServiceDto
                {
                    ServiceId = x.Key.ServiceId,

                    ServiceName = x.Key.Title,

                    Bookings = x.Count(),

                    Revenue = x.Sum(b => b.ServicePrice)
                })

                .OrderByDescending(x => x.Revenue)

                .Take(5)

                .ToList();


            // =========================
            // TOP PROVIDERS
            // =========================

            dashboard.TopProviders = bookings

                .Where(b => b.Status == "Completed")

                .GroupBy(b => new
                {
                    ProviderId = b.Service.Provider.Id,

                    ProviderName = b.Service.Provider.Name
                })

                .Select(x => new TopProviderDto
                {
                    ProviderId = x.Key.ProviderId,

                    ProviderName = x.Key.ProviderName,

                    Bookings = x.Count(),

                    Earnings = x.Sum(b => b.ProviderAmount)
                })

                .OrderByDescending(x => x.Earnings)

                .Take(5)

                .ToList();


            // =========================
            // USER GROWTH
            // =========================

            dashboard.UserGrowth = users

                .GroupBy(u => new
                {
                    u.CreatedAt.Year,
                    u.CreatedAt.Month
                })

                .OrderBy(x => x.Key.Year)
                .ThenBy(x => x.Key.Month)

                .Select(x => new UserGrowthDto
                {
                    Month = new DateTime(
                        x.Key.Year,
                        x.Key.Month,
                        1
                    ).ToString("MMM yyyy"),

                    Users = x.Count()
                })

                .ToList();

            // =========================
            // RECENT BOOKINGS
            // =========================

            dashboard.RecentBookings = bookings

                .OrderByDescending(b => b.BookingDate)

                .Take(5)

                .Select(b => new RecentBookingDto
                {
                    BookingId = b.Id,

                    CustomerName = b.User != null
                        ? b.User.Name
                        : "Unknown",

                    ServiceName = b.Service != null
                        ? b.Service.Title
                        : "Unknown",

                    ProviderName =
                        b.Service != null &&
                        b.Service.Provider != null
                            ? b.Service.Provider.Name
                            : "Unknown",

                    BookingDate = b.BookingDate,

                    AppointmentDate = b.AppointmentDate,

                    Amount = b.ServicePrice,

                    Status = b.Status,

                    PaymentStatus = b.PaymentStatus

                })

                .ToList();

            // =========================
            // RECENT REVIEWS
            // =========================

            dashboard.RecentReviews = bookings

                .Where(b => b.Review != null)

                .OrderByDescending(b => b.Review!.CreatedAt)

                .Take(5)

                .Select(b => new RecentReviewDto
                {
                    ReviewId = b.Review!.Id,

                    CustomerName = b.User != null
                        ? b.User.Name
                        : "Unknown",

                    ServiceName = b.Service != null
                        ? b.Service.Title
                        : "Unknown",

                    ProviderName =
                        b.Service != null &&
                        b.Service.Provider != null
                            ? b.Service.Provider.Name
                            : "Unknown",

                    Rating = b.Review.Rating,

                    Comment = b.Review.ReviewText,

                    ReviewDate = b.Review.CreatedAt

                })

                .ToList();

            return Ok(dashboard);
        }

        [HttpGet("users")]
        public async Task<IActionResult> GetUsers()
        {
            var users = await _context.Users
                .Where(u => u.Role == UserRole.User)
                .OrderByDescending(u => u.CreatedAt)
                .Select(u => new
                {
                    u.Id,
                    u.Name,
                    u.Email,
                    u.PhoneNumber,
                    u.CreatedAt,
                    u.IsActive

                })
                .ToListAsync();

            return Ok(users);
        }

        [HttpPut("deactivate-user/{id}")]
        public async Task<IActionResult> DeactivateUser(int id, DeactivateUserDto dto)
        {
            var user = await _context.Users
                .FirstOrDefaultAsync(u =>
                    u.Id == id &&
                    u.Role == UserRole.User);

            if (user == null)
                return NotFound();

            var adminId = int.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value
            );

            user.IsActive = false;

            _context.UserStatusHistories.Add(
                new UserStatusHistory
                {
                    UserId = user.Id,

                    Status = UserStatus.Deactivated,

                    Reason = dto.Reason,

                    AdminId = adminId,

                    ActionDate = DateTime.Now
                });

            await _context.SaveChangesAsync();

            await _context.SaveChangesAsync();

            return Ok("User deactivated successfully.");
        }

        [HttpPut("activate-user/{id}")]
        public async Task<IActionResult> ActivateUser(int id)
        {
            var user = await _context.Users
                .FirstOrDefaultAsync(u =>
                    u.Id == id &&
                    u.Role == UserRole.User);

            if (user == null)
                return NotFound("User not found.");

            var adminId = int.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value
            );

            user.IsActive = true;


            _context.UserStatusHistories.Add(
                new UserStatusHistory
                {
                    UserId = user.Id,

                    Status = UserStatus.Activated,

                    Reason = "Account Activated",

                    AdminId = adminId,

                    ActionDate = DateTime.Now
                });

            await _context.SaveChangesAsync();

            await _context.SaveChangesAsync();

            return Ok("User activated successfully.");
        }

        [HttpGet("status-history/{id}")]
        public async Task<IActionResult> GetStatusHistory(int id)
        {
            var history = await _context.UserStatusHistories
                .Where(h => h.UserId == id)
                .OrderByDescending(h => h.ActionDate)
                .Select(h => new
                {
                    Status = h.Status.ToString(),
                    h.Reason,
                    h.ActionDate,
                    AdminName = h.Admin.Name
                })
                .ToListAsync();

            return Ok(history);
        }

        [HttpGet("provider")]
        public async Task<IActionResult> GetProviders()
        {
            var providers = await _context.Users
                .Where(u => u.Role == UserRole.Provider)
                .Select(u => new
                {
                    u.Id,
                    u.Name,
                    u.Email,
                    u.PhoneNumber,
                    u.CreatedAt,
                    u.IsActive,

                    TotalServices = _context.Service
                        .Count(s => s.Providerid == u.Id),

                    AverageRating = _context.Reviews
                        .Where(r => r.ProviderId == u.Id)
                        .Average(r => (double?)r.Rating) ?? 0,

                    TotalEarnings = _context.Booking
                        .Where(b =>
                            b.Service.Providerid == u.Id &&
                            b.PaymentStatus == "Paid")
                        .Sum(b => (decimal?)b.ProviderAmount) ?? 0
                })
                .OrderByDescending(u => u.CreatedAt)
                .ToListAsync();

            return Ok(providers);
        }

        [HttpGet("provider/{id}")]
        public async Task<IActionResult> GetProvider(int id)
        {
            var provider = await _context.Users
                .Where(u => u.Id == id &&
                        u.Role == UserRole.Provider)
                .Select(u => new
                {
                    u.Id,
                    u.Name,
                    u.PhoneNumber,
                    u.Email,
                    u.CreatedAt,
                    u.IsActive,

                    TotalServices = _context.Service
                        .Count(s => s.Providerid == u.Id),

                    CompletedBookings = _context.Booking
                        .Count(b => b.Service.Providerid == u.Id &&
                            b.Status == "Completed"),

                    CancelledBookings = _context.Booking
                        .Count(b => b.Service.Providerid == u.Id &&
                        b.Status == "Cancelled"),

                    AverageRatings = _context.Reviews
                        .Where(r => r.ProviderId == u.Id)
                        .Average(r => (double?)r.Rating) ?? 0,

                    TotalEarnings = _context.Booking
                        .Where(b =>
                            b.Service.Providerid == u.Id &&
                            b.PaymentStatus == "Paid")
                        .Sum(b => (decimal?)b.ProviderAmount) ?? 0,

                    Services = _context.Service
                        .Where(s => s.Providerid == u.Id)
                        .Select(s => s.Title)
                        .ToList()
                })
                .FirstOrDefaultAsync();

            if (provider == null)
                return NotFound();

            return Ok(provider);
        }

        [HttpPut("deactivate-provider/{id}")]
        public async Task<IActionResult> DeactivateProvider(int id, DeactivateUserDto dto)
        {
            var provider = await _context.Users
                .FirstOrDefaultAsync(u =>
                    u.Id == id &&
                    u.Role == UserRole.Provider);

            if (provider == null)
                return NotFound("Provider not found.");

            if (!provider.IsActive)
                return BadRequest("Provider is already deactivated.");

            provider.IsActive = false;

            var adminId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier).Value);

            _context.UserStatusHistories.Add(
                new UserStatusHistory
                {
                    UserId = provider.Id,

                    Status = UserStatus.Deactivated,

                    Reason = dto.Reason,

                    AdminId = adminId,

                    ActionDate = DateTime.Now
                });

            await _context.SaveChangesAsync();

            return Ok("Provider deactivated successfully.");
        }

        [HttpPut("activate-provider/{id}")]
        public async Task<IActionResult> ActivateProvider(int id)
        {
            var provider = await _context.Users
                .FirstOrDefaultAsync(u =>
                    u.Id == id &&
                    u.Role == UserRole.Provider);

            if (provider == null)
                return NotFound("Provider not found.");

            if (provider.IsActive)
                return BadRequest("Provider is already active.");

            provider.IsActive = true;

            var adminId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier).Value);

            _context.UserStatusHistories.Add(
                new UserStatusHistory
                {
                    UserId = provider.Id,

                    Status = UserStatus.Activated,

                    Reason = "Account Activated",

                    AdminId = adminId,

                    ActionDate = DateTime.Now
                });

            await _context.SaveChangesAsync();

            return Ok("Provider activated successfully.");
        }

        [HttpGet("services")]
        public async Task<IActionResult> GetServices()
        {
            var services = await _context.Service
                .Include(s => s.Provider)
                .OrderByDescending(s => s.Id)
                .Select(s => new
                {
                    s.Id,
                    s.Title,
                    s.Description,
                    s.Price,
                    s.Category,
                    s.IsActive,

                    ProviderName = s.Provider.Name,

                    TotalBookings = _context.Booking
                        .Count(b => b.ServiceId == s.Id),

                    AverageRating = _context.Reviews
                        .Where(r => r.ServiceId == s.Id)
                        .Average(r => (double?)r.Rating) ?? 0
                })
                .ToListAsync();

            return Ok(services);
        }

        [HttpGet("service/{id}")]
        public async Task<IActionResult> GetService(int id)
        {
            var service = await _context.Service
                .Where(s => s.Id == id)
                .Select(s => new
                {
                    s.Id,
                    s.Title,
                    s.Description,
                    s.Price,
                    s.Category,
                    s.IsActive,
                    s.Created,

                    ProviderName = s.Provider.Name,
                    ProviderEmail = s.Provider.Email,
                    ProviderPhoneNo = s.Provider.PhoneNumber,

                    TotalBookings = _context.Booking
                        .Count(b => b.ServiceId == s.Id),

                    CompletedBooking = _context.Booking
                        .Count(b =>
                            b.ServiceId == s.Id &&
                            b.Status == "Completed"),

                    CancelledBooking = _context.Booking
                        .Count(b =>
                            b.ServiceId == s.Id &&
                            b.Status == "Cancelled"),

                    AverageRating = _context.Reviews
                        .Where(r => r.ServiceId == s.Id)
                        .Average(r => (double?)r.Rating) ?? 0
                })
                .FirstOrDefaultAsync();

            if(service == null)
                return NotFound();

            return Ok(service);

        }

        [HttpPut("deactivate-service/{id}")]
        public async Task<IActionResult> DeactivateService(int id, DeactivateServiceDto dto)
        {
            var service = await _context.Service
                .FirstOrDefaultAsync(s => s.Id == id);

            if (service == null)
                return NotFound("Service not found.");

            if (!service.IsActive)
                return BadRequest("Service is already deactivated.");

            service.IsActive = false;

            var adminId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

            _context.ServiceStatusHistories.Add(new ServiceStatusHistory
            {
                ServiceId = service.Id,
                Status = ServiceStatus.Deactivated,
                Reason = dto.Reason,
                AdminId = adminId,
                ActionDate = DateTime.Now
            });

            await _context.SaveChangesAsync();

            return Ok("Service deactivated successfully.");
        }

        [HttpPut("activate-service/{id}")]
        public async Task<IActionResult> ActivateService(int id)
        {
            var service = await _context.Service
                .FirstOrDefaultAsync(s => s.Id == id);

            if (service == null)
                return NotFound("Service not found.");

            if (service.IsActive)
                return BadRequest("Service is already active.");

            service.IsActive = true;

            var adminId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

            _context.ServiceStatusHistories.Add(new ServiceStatusHistory
            {
                ServiceId = service.Id,
                Status = ServiceStatus.Activated,
                Reason = "Service Activated",
                AdminId = adminId,
                ActionDate = DateTime.Now
            });

            await _context.SaveChangesAsync();

            return Ok("Service activated successfully.");
        }

        [HttpGet("service-history/{id}")]
        public async Task<IActionResult> GetServiceStatus(int id)
        {
            var history = await _context.ServiceStatusHistories
                .Where(h => h.ServiceId == id)
                .OrderByDescending(h => h.ActionDate)
                .Select(h => new
                {
                    Status = h.Status.ToString(),
                    h.Reason,
                    h.ActionDate,
                    AdminName = h.Admin.Name
                })
                .ToListAsync();

            return Ok(history);
        }

        [HttpGet("bookings")]
        public async Task<IActionResult> GetBookings()
        {
            var bookings = await _context.Booking
                .Include(b => b.User)
                .Include(b => b.Service)
                    .ThenInclude(s => s.Provider)
                .OrderBy(b => b.BookingDate)
                .Select(b => new
                {
                    b.Id,
                    b.BookingDate,
                    b.AppointmentDate,
                    b.Status,
                    b.PaymentStatus,

                    CustomerName = b.User.Name,
                    CustomerEmail = b.User.Email,

                    ProviderName = b.Service.Provider.Name,

                    ServiceName = b.Service.Title,
                    ServicePrice = b.Service.Price
                })
                .ToListAsync();

            return Ok(bookings);
        }

        [HttpGet("booking/{id}")]
        public async Task<IActionResult> GetBooking(int id)
        {
            var booking = await _context.Booking

                .Include(b => b.User)
                

                .Include(b => b.Service)
                    .ThenInclude(s => s.Provider)
                    
                .Include( b => b.Review)

                .Where(b => b.Id == id)

                .Select(b => new
                {
                    b.Id,

                    b.BookingDate,

                    b.AppointmentDate,

                    b.Status,

                    b.PaymentStatus,

                    b.Address,

                    b.Notes,

                    b.CancellationReason,

                    b.CancelledAt,

                    Customer = new
                    {
                        b.User.Id,
                        b.User.Name,
                        b.User.Email,
                        b.User.PhoneNumber
                    },

                    Provider = new
                    {
                        b.Service.Provider.Id,
                        b.Service.Provider.Name,
                        b.Service.Provider.Email,
                        b.Service.Provider.PhoneNumber
                    },

                    Service = new
                    {
                        b.Service.Id,
                        b.Service.Title,
                        b.Service.Category,
                        b.Service.Description,
                        b.Service.Price
                    },

                    Payment = new
                    {
                        ServicePrice = b.Service.Price,
                        TipAmounts = b.Review != null ? b.Review.TipAmount : 0,
                        b.PlatformCommission,
                        b.ProviderAmount
                    }

                })

                .FirstOrDefaultAsync();

            if (booking == null)
                return NotFound("Booking not found.");

            return Ok(booking);
        }

        [HttpGet("reviews")]
        public async Task<IActionResult> GetReviews()
        {
            var reviews = await _context.Reviews

                .Include(r => r.User)

                .Include(r => r.Booking)
                    .ThenInclude(b => b.Service)
                        .ThenInclude(s => s.Provider)

                .OrderByDescending(r => r.CreatedAt)

                .Select(r => new
                {
                    r.Id,

                    CustomerName = r.User.Name,

                    ProviderName = r.Booking.Service.Provider.Name,

                    ServiceName = r.Booking.Service.Title,

                    r.Rating,

                    r.ReviewText,

                    r.CreatedAt,

                    r.IsVisible
                })

                .ToListAsync();

            return Ok(reviews);
        }

        [HttpGet("review/{id}")]
        public async Task<IActionResult> GetReview(int id)
        {
            var review = await _context.Reviews

                .Include(r => r.User)

                .Include(r => r.Booking)
                    .ThenInclude(b => b.Service)
                        .ThenInclude(s => s.Provider)

                .Where(r => r.Id == id)

                .Select(r => new
                {
                    r.Id,

                    Customer = new
                    {
                        r.User.Name,
                        r.User.Email,
                        r.User.PhoneNumber
                    },

                    Provider = new
                    {
                        r.Booking.Service.Provider.Name,
                        r.Booking.Service.Provider.Email
                    },

                    Service = new
                    {
                        r.Booking.Service.Title,
                        r.Booking.Service.Category,
                        r.Booking.Service.Price
                    },

                    r.Rating,

                    r.ReviewText,

                    r.TipAmount,

                    r.CreatedAt,

                    BookingsDate = r.Booking.BookingDate,

                    r.IsVisible,

                    r.HiddenReason,

                    r.HiddenAt
                })

                .FirstOrDefaultAsync();

            if (review == null)
                return NotFound();

            return Ok(review);
        }

        [HttpPut("hide-review/{id}")]
        public async Task<IActionResult> HideReview(int id, HideReviewDTO dto)
        {
            var review = await _context.Reviews
                .FirstOrDefaultAsync(r => r.Id == id);

            if (review == null)
                return NotFound("Review not found.");

            if (!review.IsVisible)
                return BadRequest("Review is already hidden.");

            review.IsVisible = false;
            review.HiddenReason = dto.Reason;
            review.HiddenAt = DateTime.Now;

            review.HiddenBy = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

            await _context.SaveChangesAsync();

            return Ok("Review hidden successfully.");
        }

        [HttpPut("show-review/{id}")]
        public async Task<IActionResult> ShowReview(int id)
        {
            var review = await _context.Reviews
                .FirstOrDefaultAsync(r => r.Id == id);

            if (review == null)
                return NotFound("Review not found.");

            if (review.IsVisible)
                return BadRequest("Review is already visible.");

            review.IsVisible = true;
            review.HiddenReason = null;
            review.HiddenAt = null;
            review.HiddenBy = null;

            await _context.SaveChangesAsync();

            return Ok("Review is now visible.");
        }

        [HttpGet("booking-report")]
        public async Task<IActionResult> GetBookingReport()
        {
            var bookings = await _context.Booking

                .Include(b => b.User)

                .Include(b => b.Service)
                    .ThenInclude(s => s.Provider)

                .OrderByDescending(b => b.BookingDate)

                .Select(b => new BookingReportDto
                {
                    BookingId = b.Id,

                    CustomerName = b.User.Name,

                    ProviderName = b.Service.Provider.Name,

                    ServiceName = b.Service.Title,

                    BookingDate = b.BookingDate,

                    AppointmentDate = b.AppointmentDate,

                    BookingStatus = b.Status.ToString(),

                    PaymentStatus = b.PaymentStatus.ToString(),

                    Amount = b.Service.Price
                })

                .ToListAsync();

            return Ok(bookings);
        }

        [HttpGet("revenue-report")]
        
        public async Task<IActionResult> GetRevenueReport(
            DateTime? fromDate,
            DateTime? toDate)
        {
            var query = _context.Booking

                .Include(b => b.User)

                .Include(b => b.Service)
                    .ThenInclude(s => s.Provider)

                .Include(b => b.Review)

                .Where(b => b.PaymentStatus == "Paid");

            if (fromDate.HasValue)
            {
                query = query.Where(b => b.PaymentDate >= fromDate.Value);
            }

            if (toDate.HasValue)
            {
                var endDate = toDate.Value.Date.AddDays(1);

                query = query.Where(b => b.PaymentDate < endDate);
            }

            var bookings = await query

                .OrderByDescending(b => b.PaymentDate)

                .ToListAsync();

            var report = new RevenueReportDto();

            foreach (var booking in bookings)
            {
                decimal tip = booking.Review?.TipAmount ?? 0;

                report.TotalRevenue += booking.ServicePrice;

                report.TotalCommission += booking.PlatformCommission;

                report.TotalProviderEarnings += booking.ProviderAmount;

                report.TotalTips += tip;

                report.RevenueDetails.Add(new RevenueDetailDto
                {
                    BookingId = booking.Id,

                    CustomerName = booking.User.Name,

                    ProviderName = booking.Service.Provider.Name,

                    ServiceName = booking.Service.Title,

                    ServiceAmount = booking.ServicePrice,

                    Commission = booking.PlatformCommission,

                    ProviderEarnings = booking.ProviderAmount,

                    TipAmount = tip,

                    BookingDate = booking.BookingDate,

                    PaymentStatus = booking.PaymentStatus,

                    PaymentDate = booking.PaymentDate
                });
            }

            report.CompletedBookings = report.RevenueDetails.Count;

            return Ok(report);
        }

        [HttpGet("provider-report")]

        public async Task<IActionResult> GetProviderReport(
            DateTime? fromDate,
            DateTime? toDate)
        {
            var query = _context.Booking

                .Include(b => b.Service)
                    .ThenInclude(s => s.Provider)

                .Include(b => b.Review)

                .Where(b => b.PaymentStatus == "Paid");

            if (fromDate.HasValue)
            {
                query = query.Where(b => b.PaymentDate >= fromDate.Value);
            }

            if (toDate.HasValue)
            {
                var endDate = toDate.Value.Date.AddDays(1);

                query = query.Where(b => b.PaymentDate < endDate);
            }

            var bookings = await query.ToListAsync();

            var report = new ProviderEarningsReportDto();

            var groupedProviders = bookings
                .GroupBy(b => b.Service.Provider);

            foreach (var provider in groupedProviders)
            {
                decimal revenue = provider.Sum(x => x.ServicePrice);

                decimal commission = provider.Sum(x => x.PlatformCommission);

                decimal providerAmount = provider.Sum(x => x.ProviderAmount);

                int completedBookings = provider.Count();

                int totalReviews = provider.Count(x => x.Review != null);

                double averageRating = totalReviews == 0
                    ? 0
                    : provider
                        .Where(x => x.Review != null)
                        .Average(x => x.Review!.Rating);

                report.ProviderDetails.Add(new ProviderEarningsDetailDto
                {
                    ProviderId = provider.Key.Id,

                    ProviderName = provider.Key.Name,

                    Email = provider.Key.Email,

                    PhoneNumber = provider.Key.PhoneNumber,

                    CompletedBookings = completedBookings,

                    Revenue = revenue,

                    PlatformCommission = commission,

                    ProviderEarnings = providerAmount,

                    AverageRating = Math.Round(averageRating, 1),

                    TotalReviews = totalReviews
                });

                report.TotalProviderRevenue += revenue;

                report.TotalPlatformCommission += commission;

                report.TotalProviderEarnings += providerAmount;
            }

            report.TotalProviders = report.ProviderDetails.Count;

            return Ok(report);
        }

        [HttpGet("user-report")]
        public async Task<IActionResult> GetUserReport(
            DateTime? fromDate,
            DateTime? toDate)
        {
            var query = _context.Users
                .Include(u => u.Bookings)
                .Where(u => u.Role == UserRole.User)
                .AsQueryable();

            if (fromDate.HasValue)
            {
                query = query.Where(x => x.CreatedAt >= fromDate.Value);
            }

            if (toDate.HasValue)
            {
                var endDate = toDate.Value.Date.AddDays(1);

                query = query.Where(x => x.CreatedAt < endDate);
            }

            var users = await query.ToListAsync();

            var report = new UserReportDto();

            report.TotalUsers = users.Count;

            report.ActiveUsers = users.Count(x => x.IsActive);

            report.InactiveUsers = users.Count(x => !x.IsActive);

            report.NewUsersThisMonth = users.Count(x =>
                x.CreatedAt.Month == DateTime.Now.Month &&
                x.CreatedAt.Year == DateTime.Now.Year);

            foreach (var user in users)
            {
                report.UserDetails.Add(new UserReportDetailDto
                {
                    UserId = user.Id,

                    Name = user.Name,

                    Email = user.Email,

                    PhoneNumber = user.PhoneNumber,

                    RegisteredDate = user.CreatedAt,

                    TotalBookings = user.Bookings.Count,

                    CompletedBookings = user.Bookings.Count(x => x.Status == "Completed"),

                    CancelledBookings = user.Bookings.Count(x => x.Status == "Cancelled"),

                    IsActive = user.IsActive
                });
            }

            return Ok(report);
        }

        [HttpGet("service-report")]
        public async Task<IActionResult> GetServiceReport(
            DateTime? fromDate,
            DateTime? toDate)
        {
            var services = await _context.Service

                .Include(s => s.Provider)

                .Include(s => s.Bookings)
                    .ThenInclude(b => b.Review)

                .ToListAsync();

            var report = new ServiceReportDto();

            report.TotalServices = services.Count;

            report.ActiveServices = services.Count(x => x.IsActive);

            report.InactiveServices = services.Count(x => !x.IsActive);

            foreach (var service in services)
            {
                var bookings = service.Bookings.AsQueryable();

                if (fromDate.HasValue)
                    bookings = bookings.Where(x => x.BookingDate >= fromDate.Value).AsQueryable();

                if (toDate.HasValue)
                {
                    var endDate = toDate.Value.Date.AddDays(1);

                    bookings = bookings.Where(x => x.BookingDate < endDate).AsQueryable();
                }

                decimal revenue = bookings.Sum(x => x.ServicePrice);

                int totalBookings = bookings.Count();

                int completedBookings = bookings.Count(x => x.Status == "Completed");

                int totalReviews = bookings.Count(x => x.Review != null);

                decimal averageRating = totalReviews == 0
                    ? 0
                    : (decimal)bookings
                        .Where(x => x.Review != null)
                        .Average(x => x.Review!.Rating);

                report.TotalRevenue += revenue;

                report.ServiceDetails.Add(new ServiceReportDetailDto
                {
                    ServiceId = service.Id,

                    ServiceName = service.Title,

                    Category = service.Category,

                    ProviderName = service.Provider.Name,

                    Price = service.Price,

                    TotalBookings = totalBookings,

                    CompletedBookings = completedBookings,

                    Revenue = revenue,

                    AverageRating = Math.Round(averageRating, 1),

                    TotalReviews = totalReviews,

                    IsActive = service.IsActive
                });
            }

            return Ok(report);
        }
    }
}
