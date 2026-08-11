using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartService.Application.DTOs
{
    public class UserReportDto
    {
        public int TotalUsers { get; set; }

        public int ActiveUsers { get; set; }

        public int InactiveUsers { get; set; }

        public int NewUsersThisMonth { get; set; }

        public List<UserReportDetailDto> UserDetails { get; set; } = new();
    }
}
