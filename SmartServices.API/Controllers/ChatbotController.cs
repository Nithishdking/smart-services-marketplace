using System.Security.Claims;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SmartService.Application.DTOs;
using SmartService.Application.Interfaces;
using SmartService.Domain.Entities;
using SmartService.Infrastructure.Data;

namespace SmartServices.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ChatbotController : ControllerBase
    {
        private readonly IChatbotService _chatbotService;
        private readonly ChatbotDbContext _context;

        public ChatbotController(
            IChatbotService chatbotService,
            ChatbotDbContext context)
        {
            _chatbotService = chatbotService;
            _context = context;
        }

        [HttpPost("chat")]
        public async Task<IActionResult> Chat(
            ChatRequestDto request)
        {
            // -----------------------------------------
            // 1. Validate question
            // -----------------------------------------

            if (string.IsNullOrWhiteSpace(request.Question))
            {
                return BadRequest(
                    "Question is required.");
            }

            // -----------------------------------------
            // 2. Determine Guest / User / Provider
            // -----------------------------------------

            var isAuthenticated =
                User.Identity?.IsAuthenticated == true;

            int? userId = null;

            string userType = "Guest";

            if (isAuthenticated)
            {
                // -----------------------------------------
                // Logged-in User / Provider
                // -----------------------------------------

                var userIdClaim =
                    User.FindFirst(
                        ClaimTypes.NameIdentifier)?.Value;

                var roleClaim =
                    User.FindFirst(
                        ClaimTypes.Role)?.Value;

                // User ID must be available
                if (!int.TryParse(
                        userIdClaim,
                        out var parsedUserId))
                {
                    return Unauthorized(
                        "User identity could not be determined.");
                }

                userId = parsedUserId;

                // Determine role
                if (string.Equals(
                        roleClaim,
                        "Provider",
                        StringComparison.OrdinalIgnoreCase))
                {
                    userType = "Provider";
                }
                else
                {
                    userType = "User";
                }
            }
            else
            {
                // -----------------------------------------
                // Guest
                // -----------------------------------------

                userType = "Guest";

                // Guest details are required only when
                // creating a NEW session.
                if (!request.SessionId.HasValue)
                {
                    if (string.IsNullOrWhiteSpace(
                            request.GuestName))
                    {
                        return BadRequest(
                            "Guest name is required.");
                    }

                    if (string.IsNullOrWhiteSpace(
                            request.GuestMobile) &&
                        string.IsNullOrWhiteSpace(
                            request.GuestEmail))
                    {
                        return BadRequest(
                            "Guest mobile number or email is required.");
                    }
                }
            }
            // -----------------------------------------
            // 3. Find existing session
            //    or create a new session
            // -----------------------------------------

            ChatSession? session = null;

            if (request.SessionId.HasValue)
            {
                // Find existing session
                session = await _context.ChatSessions
                    .FirstOrDefaultAsync(
                        x => x.Id == request.SessionId.Value);

                if (session == null)
                {
                    return BadRequest(
                        "Chat session not found.");
                }

                // -----------------------------------------
                // 4. Validate session ownership
                // -----------------------------------------

                if (isAuthenticated)
                {
                    // Logged-in User / Provider
                    if (session.UserId != userId)
                    {
                        return Unauthorized(
                            "Invalid chat session.");
                    }

                    if (!string.Equals(
                            session.UserType,
                            userType,
                            StringComparison.OrdinalIgnoreCase))
                    {
                        return Unauthorized(
                            "Invalid chat session.");
                    }
                }
                else
                {
                    // Guest session
                    if (!string.Equals(
                            session.UserType,
                            "Guest",
                            StringComparison.OrdinalIgnoreCase))
                    {
                        return Unauthorized(
                            "Invalid chat session.");
                    }
                }

                // Update activity time
                session.LastActivityAt =
                    DateTime.UtcNow;

                await _context.SaveChangesAsync();
            }
            else
            {
                // -----------------------------------------
                // 5. Create new chat session
                // -----------------------------------------

                session = new ChatSession
                {
                    UserId = userId,

                    UserType = userType,

                    GuestName = isAuthenticated
                        ? null
                        : request.GuestName,

                    GuestMobile = isAuthenticated
                        ? null
                        : request.GuestMobile,

                    GuestEmail = isAuthenticated
                        ? null
                        : request.GuestEmail,

                    CreatedAt = DateTime.UtcNow,

                    LastActivityAt = DateTime.UtcNow
                };

                _context.ChatSessions.Add(session);

                await _context.SaveChangesAsync();
            }

            // -----------------------------------------
            // 6. Get chatbot answer
            // -----------------------------------------

            var answer =
                await _chatbotService.AskAsync(
                    request,
                    userId,
                    userType,
                    session);

            // -----------------------------------------
            // 7. Save User question
            // -----------------------------------------

            var userMessage = new ChatMessage
            {
                ChatSessionId = session.Id,

                UserId = userId,

                MessageType = "User",

                MessageText = request.Question,

                CreatedAt = DateTime.UtcNow
            };

            _context.ChatMessages.Add(
                userMessage);

            // -----------------------------------------
            // 8. Save chatbot answer
            // -----------------------------------------

            var assistantMessage = new ChatMessage
            {
                ChatSessionId = session.Id,

                UserId = userId,

                MessageType = "Assistant",

                MessageText = answer,

                CreatedAt = DateTime.UtcNow
            };

            _context.ChatMessages.Add(
                assistantMessage);

            // -----------------------------------------
            // 9. Update last activity
            // -----------------------------------------

            session.LastActivityAt =
                DateTime.UtcNow;

            await _context.SaveChangesAsync();

            // -----------------------------------------
            // 10. Return response
            // -----------------------------------------

            return Ok(new
            {
                sessionId = session.Id,

                userType = userType,

                answer = answer
            });
        }
    }
}