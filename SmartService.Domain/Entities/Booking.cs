using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartService.Domain.Entities
{
    public class Booking
    {
        public int Id { get; set; }
        public DateTime BookingDate { get; set; }
        public string Status { get; set; }
        public string Address { get; set; }
        public string Notes { get; set; }
        public DateTime AppointmentDate { get; set; }
        public decimal CancellationCharge { get; set; }
        public DateTime? CancelledAt { get; set; }
        public string? CancellationReason { get; set; }
        public DateTime? ApprovedAt { get; set; }
        public DateTime? RejectedAt { get; set; }
        public DateTime? CompletedAt { get; set; }
        public string? RejectionReason { get; set; }
        public decimal ServicePrice { get; set; }
        public decimal PlatformCommission { get; set; }
        public decimal ProviderAmount { get; set; }
        public string PaymentStatus { get; set; } = "Pending";

        // Later (Razorpay)
        public string? PaymentId { get; set; }

        public DateTime? PaymentDate { get; set; }
        //Foreign Key
        public int UserId { get; set; }
        public int ServiceId { get; set; }

        //Navigation Properties
        public User User { get; set; }
        public Service Service { get; set; }

        public Review? Review { get; set; }

    }
}
