using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartService.Domain.Entities
{
    public class Message
    {
        public int Id { get; set; }

        public int BookingId { get; set; }

        public int SenderId { get; set; }

        public int ReceiverId { get; set; }

        public string MessageText { get; set; }

        public DateTime SentAt { get; set; }
            = DateTime.Now;

        public bool IsSeen { get; set; } = false;

        public DateTime? SeenAt { get; set; }

        public Booking Booking { get; set; }

        public User Sender { get; set; }

        public User Receiver { get; set; }
    }

}
