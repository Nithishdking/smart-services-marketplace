using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartService.Application.DTOs
{
    public class AdminDashboardDto
    {
        // KPI
        public int TotalUsers { get; set; }
        public int TotalProviders { get; set; }
        public int TotalServices { get; set; }
        public int TotalBookings { get; set; }

        public int CompletedBookings { get; set; }
        public int CancelledBookings { get; set; }
        public int PendingBookings { get; set; }
        public int ApprovedBookings { get; set; }

        public int TotalReviews { get; set; }

        public decimal PlatformRevenue { get; set; }

        // Charts
        public List<MonthlyRevenueDto> MonthlyRevenue { get; set; } = new();

        public List<MonthlyBookingDto> MonthlyBookings { get; set; } = new();

        public List<BookingStatusDto> BookingStatus { get; set; } = new();

        public List<TopServiceDto> TopServices { get; set; } = new();

        public List<TopProviderDto> TopProviders { get; set; } = new();

        public List<UserGrowthDto> UserGrowth { get; set; } = new();

        public List<RecentBookingDto> RecentBookings { get; set; } = new();

        public List<RecentReviewDto> RecentReviews { get; set; } = new();
    }


    public class MonthlyRevenueDto
    {
        public string Month { get; set; } = string.Empty;

        public decimal Revenue { get; set; }
    }


    public class MonthlyBookingDto
    {
        public string Month { get; set; } = string.Empty;

        public int Bookings { get; set; }
    }


    public class BookingStatusDto
    {
        public string Status { get; set; } = string.Empty;

        public int Count { get; set; }
    }


    public class TopServiceDto
    {
        public int ServiceId { get; set; }

        public string ServiceName { get; set; } = string.Empty;

        public int Bookings { get; set; }

        public decimal Revenue { get; set; }
    }


    public class TopProviderDto
    {
        public int ProviderId { get; set; }

        public string ProviderName { get; set; } = string.Empty;

        public int Bookings { get; set; }

        public decimal Earnings { get; set; }
    }


    public class UserGrowthDto
    {
        public string Month { get; set; } = string.Empty;

        public int Users { get; set; }
    }

    public class RecentBookingDto
    {
        public int BookingId { get; set; }

        public string CustomerName { get; set; } = string.Empty;

        public string ServiceName { get; set; } = string.Empty;

        public string ProviderName { get; set; } = string.Empty;

        public DateTime BookingDate { get; set; }

        public DateTime? AppointmentDate { get; set; }

        public decimal Amount { get; set; }

        public string Status { get; set; } = string.Empty;

        public string PaymentStatus { get; set; } = string.Empty;
    }

    public class RecentReviewDto
    {
        public int ReviewId { get; set; }

        public string CustomerName { get; set; } = string.Empty;

        public string ServiceName { get; set; } = string.Empty;

        public string ProviderName { get; set; } = string.Empty;

        public int Rating { get; set; }

        public string Comment { get; set; } = string.Empty;

        public DateTime ReviewDate { get; set; }
    }
}
