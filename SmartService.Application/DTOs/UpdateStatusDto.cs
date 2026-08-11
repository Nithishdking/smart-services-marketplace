using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartService.Application.DTOs
{
    public class UpdateStatusDto
    {
        public int BookingId { get; set; }
        public string Status { get; set; }
    }
}
