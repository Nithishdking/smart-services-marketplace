using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using SmartService.Domain.Entities;
using SmartService.Domain.Enums;

namespace SmartService.Domain.Entities
{
    public class User
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Email { get; set; }
        public string Password { get; set; }
        public string PhoneNumber { get; set; }
        public UserRole Role { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public string? ProfileImg { get; set; }
        public string? Provider_Bio {  get; set; }
        public string? Provider_Experience { get; set; }
        public string? Provider_Address { get; set; }
        public bool IsActive { get; set; } = true;


        public ICollection<Booking> Bookings { get; set; }
        public ICollection<Service> Services { get; set; }
    }
}
