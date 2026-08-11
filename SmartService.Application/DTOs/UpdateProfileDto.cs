using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartService.Application.DTOs
{
    public class UpdateProfileDto
    {
        public string? Name { get; set; }

        public string? PhoneNumber { get; set; }

        public string? Address { get; set; }

        public string? Bio { get; set; }

        public string? Experience { get; set; }

        public string? BusinessName { get; set; }
    }
}