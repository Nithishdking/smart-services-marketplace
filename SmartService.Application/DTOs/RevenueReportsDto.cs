using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartService.Application.DTOs
{
    public class RevenueReportDto
    {
        public decimal TotalRevenue { get; set; }

        public decimal TotalCommission { get; set; }

        public decimal TotalProviderEarnings { get; set; }

        public decimal TotalTips { get; set; }

        public int CompletedBookings { get; set; }

        public List<RevenueDetailDto> RevenueDetails { get; set; } = new();
    }
}
