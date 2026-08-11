using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using SmartService.Domain.Enums;

namespace SmartService.Domain.Entities
{
    public class UserStatusHistory
    {
        public int Id { get; set; }

        public int UserId { get; set; }

        public User User { get; set; }

        public UserStatus Status { get; set; }

        public string? Reason { get; set; }

        public int AdminId { get; set; }

        public User Admin { get; set; }

        public DateTime ActionDate { get; set; } = DateTime.Now;
    }
}