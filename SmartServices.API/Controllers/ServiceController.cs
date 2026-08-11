using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using SmartService.Infrastructure.Data;
using SmartService.Domain.Entities;
using SmartService.Application.DTOs;
using System.Security.Claims;


namespace SmartServices.API.Controllers
{
    [Authorize]

    [ApiController]
    [Route("api/[controller]")]
    public class ServiceController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ServiceController(AppDbContext context)
        {
            _context = context;
        }

        [Authorize(Roles = "Provider")]
        [HttpPost("AddService")]
        public async Task<IActionResult> AddServices(ServiceDto dto)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier).Value);

            var service = new Service
            {
                Title = dto.Title,
                Description = dto.Description,
                Price = dto.Price,
                Category = dto.Category,
                Created = dto.Created,
                Providerid = userId
                
            };

            _context.Service.Add(service);
            await _context.SaveChangesAsync();

            return Ok("Service added Successfully");
        }

        [Authorize(Roles = "User")]
        [HttpGet("category/{category}")]
        public IActionResult GetServicesByCategory(string category) {
            var service = _context.Service
                .Where(s => s.Category == category)
                .ToList();

            return Ok(service);

        }

        [Authorize(Roles = "User")]
        [HttpGet("price-filter")]
        public IActionResult FilterByPrice(decimal minPrice, decimal maxPrice)
        {
            var services = _context.Service
                .Where(s =>
                s.Price >= minPrice &&
                s.Price <= maxPrice)
                .ToList();

            return Ok(services);
        }


        [Authorize(Roles = "User")]
        [HttpGet("sort")]
        public IActionResult SortServices(string type)
        {
            var services = type switch
            {
                "low-high" =>
                _context.Service
                .OrderBy(s => s.Price)
                .ToList(),

                "high-low" =>
                _context.Service
                .OrderByDescending(s => s.Price)
                .ToList(),

                _ => _context.Service.ToList()
            };
            return Ok(services);
        }

        [Authorize(Roles = "User")]
        [HttpGet("search")]
        public IActionResult GetSearch(string keyword)
        {
            var services = _context.Service
                .Where(x => x.Title.Contains(keyword))
                .ToList();

            return Ok(services);
        }

        [Authorize(Roles = "User")]
        [HttpGet("Get-Services")]
        public IActionResult GetServices()
        {
            var services = _context.Service
                .Select(s => new
                {
                    s.Id,
                    s.Title,
                    s.Description,
                    s.Price,
                    s.Category,

                    AverageRating = _context.Reviews
                    .Where(r => r.ServiceId == s.Id)
                    .Average(r => (double?)r.Rating) ?? 0,

                    ReviewCount = _context.Reviews
                    .Count(r => r.ServiceId == s.Id)
                })
                .ToList();

            return Ok(services);
        }

        [Authorize(Roles = "Provider")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteMyService(int id)
        {
            var services = await _context.Service.FindAsync(id);

            if (services == null)
                return NotFound();

            _context.Service.Remove(services);
            await _context.SaveChangesAsync();

            return Ok("Service Successfully Deleted");
        }
        

        [Authorize(Roles = "Provider")]
        [HttpGet("my-services")]
        public async Task<IActionResult> GetMyServices()
        {
            var providerId = int.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value
            );

            var services = await _context.Service
                .Where(s => s.Providerid == providerId)
                .ToListAsync();

            return Ok(services);
        }

        [Authorize(Roles = "Provider")]
        [HttpPut("update/{id}")]
        public async Task<IActionResult> UpdateService(int id, ServiceDto dto)
        {
            var providerId = int.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value
            );

            var service = await _context.Service
                .FirstOrDefaultAsync(
                    s => s.Id == id &&
                         s.Providerid == providerId
                );

            if (service == null)
                return NotFound();

            service.Title = dto.Title;
            service.Description = dto.Description;
            service.Price = dto.Price;
            service.Category = dto.Category;

            await _context.SaveChangesAsync();

            return Ok("Service Updated");
        }

        [Authorize(Roles = "User")]
        [HttpGet("{id}")]
        public IActionResult GetServiceById(int id)
        {
            var service = _context.Service
                .Include(s => s.Provider)
                .Where(s => s.Id == id)
                .Select(s => new
                {
                    id = s.Id,
                    title = s.Title,
                    category = s.Category,
                    price = s.Price,
                    description = s.Description,
                    experience = s.Provider.Provider_Experience,
                    providerName = s.Provider.Name,
                    phoneNumber = s.Provider.PhoneNumber,

                    averageRating = _context.Reviews
                        .Where(r => r.ServiceId == s.Id)
                        .Average(r => (double?)r.Rating) ?? 0,

                    reviewCount = _context.Reviews
                        .Count(r => r.ServiceId == s.Id),

                    reviews = _context.Reviews
                        .Where(r => r.ServiceId == s.Id)
                        .OrderByDescending(r => r.CreatedAt)
                        .Take(5)
                        .Select(r => new
                        {
                            userName = r.User.Name,
                            rating = r.Rating,
                            reviewText = r.ReviewText,
                            createdAt = r.CreatedAt
                        })
                        .ToList()
                })
                .FirstOrDefault();

            if (service == null)
                return NotFound();

            return Ok(service);
        }

    }


}
