using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartService.Application.DTOs
{
    public class RevenueDetailDto
    {
        public int BookingId { get; set; }

        public string CustomerName { get; set; } = string.Empty;

        public string ProviderName { get; set; } = string.Empty;

        public string ServiceName { get; set; } = string.Empty;

        public decimal ServiceAmount { get; set; }

        public decimal Commission { get; set; }

        public decimal ProviderEarnings { get; set; }

        public decimal TipAmount { get; set; }

        public DateTime BookingDate { get; set; }

        public string PaymentStatus { get; set; } = string.Empty;

        public DateTime? PaymentDate { get; set; }
    }
}
