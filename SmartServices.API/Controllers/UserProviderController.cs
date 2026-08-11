using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SmartService.Application.DTOs;
using SmartService.Infrastructure.Data;
using System.Security.Claims;

namespace SmartServices.API.Controllers
{
    
    
        [Authorize]
        [ApiController]
        [Route("api/[controller]")]
        public class UserProviderController : ControllerBase
        {
            private readonly AppDbContext _context;
            private readonly IWebHostEnvironment _environment;
            public UserProviderController(AppDbContext context, IWebHostEnvironment environment)
            {
                _context = context;
                _environment = environment;
            }

        [HttpGet("profile")]
        public async Task<IActionResult> GetProfile()
        {
            var userId = int.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value
            );

            var user = await _context.Users
                .Where(u => u.Id == userId)
                .Select(u => new
                {
                    id = u.Id,
                    name = u.Name,
                    email = u.Email,
                    phoneNumber = u.PhoneNumber,
                    role = u.Role,

                    profileImage = u.ProfileImg,

                    address = u.Provider_Address,
                    bio = u.Provider_Bio,
                    experience = u.Provider_Experience
                })
                .FirstOrDefaultAsync();

            if (user == null)
            {
                return NotFound("User Not Found");
            }

            return Ok(user);
        }

        [HttpPut("update-profile")]
            public async Task<IActionResult> UpdateProfile(
            UpdateProfileDto dto)
            {
                var userId = int.Parse(
                    User.FindFirst(ClaimTypes.NameIdentifier)!.Value
                );

                var user = await _context.Users.FindAsync(userId);

                if (user == null)
                    return NotFound("User not found");

                user.Name = dto.Name;
                user.PhoneNumber = dto.PhoneNumber;
                user.Provider_Address = dto.Address;
                user.Provider_Bio = dto.Bio;
                user.Provider_Experience = dto.Experience;
                

                await _context.SaveChangesAsync();

                return Ok(new
                {
                    message = "Profile updated successfully"
                });
            }

            [HttpPost("upload-profile-image")]
            public async Task<IActionResult> UploadProfileImage(
            IFormFile file)
            {
                if (file == null || file.Length == 0)
                {
                    return BadRequest("No file uploaded");
                }

                // Allowed extensions
                var allowedExtensions =
                    new[] { ".jpg", ".jpeg", ".png" };

                var extension =
                    Path.GetExtension(file.FileName).ToLower();

                if (!allowedExtensions.Contains(extension))
                {
                    return BadRequest("Invalid file type");
                }

                // File size validation (2MB)
                if (file.Length > 2 * 1024 * 1024)
                {
                    return BadRequest("File size exceeds 2MB");
                }

                var userId = int.Parse(
                    User.FindFirst(ClaimTypes.NameIdentifier)!.Value
                );

                var user = await _context.Users.FindAsync(userId);

                if (user == null)
                    return NotFound("User not found");

                // Upload folder
                string uploadsFolder = Path.Combine(
                    _environment.WebRootPath,
                    "uploads"
                );

                // Create folder if not exists
                if (!Directory.Exists(uploadsFolder))
                {
                    Directory.CreateDirectory(uploadsFolder);
                }

                // Unique filename
                string uniqueFileName =
                    Guid.NewGuid().ToString() + extension;

                string filePath = Path.Combine(
                    uploadsFolder,
                    uniqueFileName
                );

                // Save file
                using (var stream = new FileStream(
                    filePath,
                    FileMode.Create))
                {
                    await file.CopyToAsync(stream);
                }

                // Save image path in database
                user.ProfileImg =
                    "/uploads/" + uniqueFileName;

                await _context.SaveChangesAsync();

                return Ok(new
                {
                    message = "Profile image uploaded successfully",
                    imageUrl = user.ProfileImg
                });
            }

        [HttpPut("change-password")]
        public async Task<IActionResult> ChangePassword(ChangePasswordDto dto)
        {
            var userId = int.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value
            );

            var user = await _context.Users.FindAsync(userId);

            if (user == null)
                return NotFound("User not found");

            // Verify current password

            if (!BCrypt.Net.BCrypt.Verify(
                    dto.CurrentPassword,
                    user.Password))
            {
                return BadRequest(
                    "Current password is incorrect"
                );
            }

            // Check new password and confirm password

            if (dto.NewPassword != dto.ConfirmPassword)
            {
                return BadRequest(
                    "New Password and Confirm Password do not match"
                );
            }

            // Optional password policy

            if (dto.NewPassword.Length < 8)
            {
                return BadRequest(
                    "Password must be at least 8 characters"
                );
            }

            // Save new password

            user.Password =
                BCrypt.Net.BCrypt.HashPassword(
                    dto.NewPassword
                );

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Password changed successfully"
            });
        }
    }
    
}
