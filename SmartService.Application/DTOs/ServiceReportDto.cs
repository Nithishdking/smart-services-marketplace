using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartService.Application.DTOs
{
    public class ServiceReportDto
    {
        public int TotalServices { get; set; }

        public int ActiveServices { get; set; }

        public int InactiveServices { get; set; }

        public decimal TotalRevenue { get; set; }

        public List<ServiceReportDetailDto> ServiceDetails { get; set; } = new();
    }
}
