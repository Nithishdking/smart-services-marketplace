using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartService.Domain.Entities
{
    public class ReviewModerationHistory
    {
        public int Id { get; set; }

        public int ReviewId { get; set; }

        public bool IsVisible { get; set; }

        public string? Reason { get; set; }

        public int AdminId { get; set; }

        public DateTime ActionDate { get; set; } = DateTime.Now;
    }
}
