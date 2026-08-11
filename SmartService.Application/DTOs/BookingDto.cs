using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartService.Application.DTOs
{
    public class BookingDto
    {
        public int ServiceId { get; set; }
        
        public string Address { get; set; }
        public string? Notes { get; set; }
        public DateTime AppointmentDate { get; set; }
        public string? CancellationReason { get; set; }
    }
}
