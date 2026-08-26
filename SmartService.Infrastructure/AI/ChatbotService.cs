using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using SmartService.Application.DTOs;
using SmartService.Application.Interfaces;
using SmartService.Domain.Entities;
using SmartService.Infrastructure.Data;

namespace SmartService.Infrastructure.AI
{
    public class ChatbotService : IChatbotService
    {
        private readonly ISemanticSearchService _semanticSearchService;
        private readonly ChatbotDbContext _context;

        public ChatbotService(
            ISemanticSearchService semanticSearchService,
            ChatbotDbContext context)
        {
            _semanticSearchService = semanticSearchService;
            _context = context;
        }

        public async Task<string> AskAsync(
            ChatRequestDto request,
            int? userId,
            string userType,
            ChatSession session)
        {
            if (string.IsNullOrWhiteSpace(request.Question))
            {
                return "Please enter a question.";
            }

            var results =
                await _semanticSearchService.SearchAsync(
                    request.Question, userType,
                    3);

            string answer;

            if (results == null || results.Count == 0)
            {
                answer =
                    "Sorry, I could not find information about that in the Smart Services manual.";
            }
            else
            {
                answer = results.First().Content;
            }

            // Save user message
            var userMessage = new ChatMessage
            {
                ChatSessionId = session.Id,
                UserId = userId,
                MessageType = "User",
                MessageText = request.Question,
                CreatedAt = DateTime.UtcNow
            };

            _context.ChatMessages.Add(userMessage);

            // Save bot message
            var botMessage = new ChatMessage
            {
                ChatSessionId = session.Id,
                UserId = userId,
                MessageType = "Bot",
                MessageText = answer,
                CreatedAt = DateTime.UtcNow
            };

            _context.ChatMessages.Add(botMessage);

            session.LastActivityAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();

            return answer;
        }
    }
}