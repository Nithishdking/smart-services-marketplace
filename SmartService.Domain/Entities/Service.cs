using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using SmartService.Domain.Entities;

namespace SmartService.Domain.Entities
{
    public class Service
    {
        public ICollection<Booking> Bookings { get; set; }
        
        public ICollection<Review> Reviews { get; set; }
        public int Id { get; set; }
        public string Title { get; set; }
        public string Description { get; set; }
        public decimal Price { get; set; }
        public string Category { get; set; }

        public DateTime Created { get; set; } = DateTime.Now;

        public bool IsActive { get; set; } = true;
        //Foreign Key
        public int Providerid { get; set; }

        //Navigation Property
        public User Provider { get; set; }
    }
}
