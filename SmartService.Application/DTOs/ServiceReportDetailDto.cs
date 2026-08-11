using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartService.Application.DTOs
{
    public class ServiceReportDetailDto
    {
        public int ServiceId { get; set; }

        public string ServiceName { get; set; } = string.Empty;

        public string Category { get; set; } = string.Empty;

        public string ProviderName { get; set; } = string.Empty;

        public decimal Price { get; set; }

        public int TotalBookings { get; set; }

        public int CompletedBookings { get; set; }

        public decimal Revenue { get; set; }

        public decimal AverageRating { get; set; }

        public int TotalReviews { get; set; }

        public bool IsActive { get; set; }
    }
}
