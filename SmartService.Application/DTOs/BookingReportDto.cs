using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartService.Application.DTOs
{
    public class BookingReportDto
    {
        public int BookingId { get; set; }

        public string CustomerName { get; set; } = string.Empty;

        public string ProviderName { get; set; } = string.Empty;

        public string ServiceName { get; set; } = string.Empty;

        public DateTime BookingDate { get; set; }

        public DateTime AppointmentDate { get; set; }

        public string BookingStatus { get; set; } = string.Empty;

        public string PaymentStatus { get; set; } = string.Empty;

        public decimal Amount { get; set; }
    }
}
