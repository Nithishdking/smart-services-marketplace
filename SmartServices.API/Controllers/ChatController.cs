using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using SmartService.Infrastructure.Data;
using SmartService.Domain.Entities;
using SmartService.Application.DTOs;
using System.Security.Claims;


namespace SmartServices.API.Controllers
{
    
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ChatController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ChatController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost("send")]
        public async Task<IActionResult> SendMessage(SendMessageDto dto)
        {
            try
            {
                var senderId = int.Parse(
                    User.FindFirst(ClaimTypes.NameIdentifier)!.Value
                );

                var booking = await _context.Booking
                    .Include(b => b.Service)
                    .FirstOrDefaultAsync(
                        b => b.Id == dto.BookingId
                    );

                if (booking == null)
                    return BadRequest("Booking not found");

                int receiverId;

                // User -> Provider
                if (senderId == booking.UserId)
                {
                    receiverId = booking.Service.Providerid;
                }
                // Provider -> User
                else if (senderId == booking.Service.Providerid)
                {
                    receiverId = booking.UserId;
                }
                else
                {
                    return BadRequest("You are not part of this booking");
                }

                var message = new Message
                {
                    BookingId = dto.BookingId,
                    SenderId = senderId,
                    ReceiverId = receiverId,
                    MessageText = dto.MessageText,
                    SentAt = DateTime.Now
                };


                _context.Messages.Add(message);

                await _context.SaveChangesAsync();

                // Get sender name
                var sender = await _context.Users
                    .FirstOrDefaultAsync(u => u.Id == senderId);

                // Create notification
                var notification = new Notification
                {
                    UserId = receiverId,

                    BookingId = booking.Id,

                    ServiceId = booking.ServiceId,

                    Title = "💬 New Message",

                    Message = $"{sender.Name} sent you a message regarding \"{booking.Service.Title}\".",

                    IsRead = false,

                    CreatedAt = DateTime.Now
                };

                _context.Notifications.Add(notification);

                await _context.SaveChangesAsync();

                return Ok("Message Sent");
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("{bookingId}")]
        public async Task<IActionResult> GetMessages(int bookingId)
        {
            var messages =
                await _context.Messages
                .Where(m =>
                    m.BookingId == bookingId)
                .OrderBy(m => m.SentAt)
                .Select(m => new
                {
                    m.Id,
                    m.SenderId,
                    m.ReceiverId,
                    m.MessageText,
                    m.SentAt,
                    m.IsSeen,
                    m.SeenAt

                })
                .ToListAsync();

            return Ok(messages);
        }

        [HttpPut("{bookingId}/seen")]
        public async Task<IActionResult> MarkMessagesAsSeen(int bookingId)
        {
            var userId = int.Parse(
                User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

            var messages = await _context.Messages
                .Where(m =>
                m.BookingId == bookingId &&
                m.ReceiverId == userId &&
                !m.IsSeen)
                .ToListAsync();

            foreach (var message in messages)
            {
                message.IsSeen = true;
                message.SeenAt = DateTime.Now;
            }

            await _context.SaveChangesAsync();
            return Ok(messages);
        }
    }
}
