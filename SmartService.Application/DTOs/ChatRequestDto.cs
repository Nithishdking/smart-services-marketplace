using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartService.Application.DTOs
{
    public class ChatRequestDto
    {
        public string Question { get; set; } = string.Empty;

        public int? SessionId { get; set; }

        public string? GuestName { get; set; }

        public string? GuestMobile { get; set; }

        public string? GuestEmail { get; set; }
    }
}
