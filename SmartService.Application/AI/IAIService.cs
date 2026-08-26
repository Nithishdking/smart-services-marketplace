using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using SmartService.Application.DTOs;

namespace SmartService.Application.AI
{
    public interface IAIService
    {
        Task<AIRecommendationResponseDto> RecommendServicesAsync(string message);
    }

   
}
