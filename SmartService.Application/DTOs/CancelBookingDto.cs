using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartService.Application.DTOs
{
    public class CancelBookingDto
    {
        public string CancellationReason { get; set; } = string.Empty;
    }
}
