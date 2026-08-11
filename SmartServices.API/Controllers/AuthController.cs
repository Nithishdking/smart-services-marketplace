using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SmartService.Infrastructure.Data;
using SmartService.Domain.Entities;
using SmartService.Application.DTOs;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using System.Text;
using SmartService.Application.Services;
using SmartService.Domain.Enums;

namespace SmartServices.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _Context;

        public AuthController(AppDbContext context)
        {
            _Context = context;
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register(RegisterDto dto)
        {
            if(!ModelState.IsValid)
                return BadRequest(ModelState);

            var user = new User
            {
                Name = dto.Name,
                Email = dto.Email,
                PhoneNumber = dto.PhoneNumber,
                Password = HashPassword.Hash(dto.Password),
                Role = dto.Role
            };
            _Context.Users.Add(user);
            await _Context.SaveChangesAsync();

            return Ok("User Registered Successfully");
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginDto dto)
        {
            // Step 1: Find user by email ONLY
            var user = await _Context.Users
                .FirstOrDefaultAsync(x => x.Email == dto.Email);

            if (!user.IsActive)
            {
                var lastStatus = await _Context.UserStatusHistories
                    .Where(h =>
                        h.UserId == user.Id &&
                        h.Status == UserStatus.Deactivated)
                    .OrderByDescending(h => h.ActionDate)
                    .FirstOrDefaultAsync();

                return BadRequest(new
                {
                    message = "Your account has been deactivated.",
                    reason = lastStatus?.Reason
                });
            }
            if (user == null)
                return Unauthorized("Invalid Credentials");

            if (!HashPassword.Verify(
        dto.Password,
        user.Password))
            {
                return Unauthorized("Invalid Credentials");
            }
            // Step 4: Generate token
            var token = GenerateJwtToken(user);

            return Ok(new
            {
                token = token,
                user = user.Email
            });
        }

        //Admin Role
        [Authorize(Roles = "Admin")]
        [HttpGet("admin-data")]
        public IActionResult GetAdminData()
        {
            return Ok("Only admin can access this");
        }

        //Provider Role
        [Authorize(Roles = "Provider")]
        [HttpPost("add-service")]
        public IActionResult AddService()
        {
            return Ok("Only Provider can add services");
        }

        [Authorize(Roles = "User")]
        [HttpPost("book-service")]
        public IActionResult BookService()
        {
            return Ok("Only user can book services");
        }

        private string GenerateJwtToken(User user)
        {
            var jwtSettings = HttpContext.RequestServices
                .GetRequiredService<IConfiguration>()
                .GetSection("Jwt");

            var key = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(jwtSettings["Key"]));

            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var claims = new[]
            {
                new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
                new Claim(ClaimTypes.Name, user.Name),
                new Claim(ClaimTypes.Email, user.Email),
                new Claim(ClaimTypes.Role, user.Role.ToString())
            };

            var token = new JwtSecurityToken(
                issuer: jwtSettings["Issuer"],
                audience: jwtSettings["Audience"],
                claims: claims,
                expires: DateTime.UtcNow.AddMinutes(
                    Convert.ToDouble(jwtSettings["DurationInMinutes"])),
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }

    }
}
