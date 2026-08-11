using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartService.Application.DTOs
{
    public class ProviderEarningsReportDto
    {
        public decimal TotalProviderRevenue { get; set; }

        public decimal TotalPlatformCommission { get; set; }

        public decimal TotalProviderEarnings { get; set; }

        public int TotalProviders { get; set; }

        public List<ProviderEarningsDetailDto> ProviderDetails { get; set; } = new();
    }
}
