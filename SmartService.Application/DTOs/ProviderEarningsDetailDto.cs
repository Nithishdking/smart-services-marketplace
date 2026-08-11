using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartService.Application.DTOs
{
    public class ProviderEarningsDetailDto
    {
        public int ProviderId { get; set; }

        public string ProviderName { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;

        public string PhoneNumber { get; set; } = string.Empty;

        public int CompletedBookings { get; set; }

        public decimal Revenue { get; set; }

        public decimal PlatformCommission { get; set; }

        public decimal ProviderEarnings { get; set; }

        public double AverageRating { get; set; }

        public int TotalReviews { get; set; }
    }
}
