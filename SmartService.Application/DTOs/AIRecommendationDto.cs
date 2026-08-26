using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartService.Application.DTOs
{
    public class AIRecommendationDto
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public decimal Price { get; set; }

        public double AverageRating { get; set; }
        public int ReviewCount { get; set; }
        public int BookingCount { get; set; }

        public double RecommendationScore { get; set; }
    }

    public class AIRecommendationResponseDto
    {
        public string Category { get; set; } = string.Empty;
        public string Message { get; set; } = string.Empty;

        public List<AIRecommendationDto> Services { get; set; } = new();
    }
}
