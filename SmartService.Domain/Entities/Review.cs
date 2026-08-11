using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartService.Domain.Entities
{

        public class Review
        {
            public int Id { get; set; }

            // Foreign Keys
            public int BookingId { get; set; }

            public int UserId { get; set; }

            public int ProviderId { get; set; }

            public int ServiceId { get; set; }

            // Review Details
            public int Rating { get; set; }

            public string ReviewText { get; set; }

            public decimal TipAmount { get; set; }

            public bool IsVisible { get; set; } = true;

            public string? HiddenReason { get; set; }

            public DateTime? HiddenAt { get; set; }

            public int? HiddenBy { get; set; }

            public User? Admin { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.Now;

            // Navigation Properties
            public Booking Booking { get; set; }

            public User User { get; set; }
            public Service Service { get; set; }
        }

}
