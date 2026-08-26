using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartService.Domain.Entities
{
    public class ChatSession
    {
        public int Id { get; set; }

        public int? UserId { get; set; }

        public string UserType { get; set; } = string.Empty;

        public string? GuestName { get; set; }

        public string? GuestMobile { get; set; }

        public string? GuestEmail { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public DateTime LastActivityAt { get; set; } = DateTime.UtcNow;
    }
    
}
