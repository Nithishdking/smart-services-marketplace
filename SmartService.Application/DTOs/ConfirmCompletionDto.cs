using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartService.Application.DTOs
{
    public class ConfirmCompletionDto
    {
        public int Rating {  get; set; }
        public string ReviewText { get; set; }
        public decimal TipAmount { get; set; }

    }
}
