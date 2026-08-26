using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using SmartService.Application.DTOs;
using SmartService.Domain.Entities;

namespace SmartService.Application.Interfaces
{
    public interface IChatbotService
    {
        Task<string> AskAsync(
    ChatRequestDto request,
    int? userId,
    string userType,
    ChatSession session);
    }
}
