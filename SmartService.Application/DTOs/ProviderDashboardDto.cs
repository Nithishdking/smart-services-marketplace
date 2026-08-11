using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartService.Application.DTOs
{
    public class ProviderDashboardDto
    {
        public int TotalServices { get; set; }
        public int PendingBookings { get; set; }
        public int CompletedBookings { get; set; }
        public int CanceledBookings { get; set; }
        public decimal TotalEarnings { get; set; }
        public decimal MonthlyEarning { get; set; }
    }
}
