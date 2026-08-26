using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using SmartService.Application.AI;
using SmartService.Application.DTOs;
using SmartService.Infrastructure.Data;

namespace SmartService.Infrastructure.AI;

public class LocalAIService : IAIService
{
    private readonly AppDbContext _context;

    public LocalAIService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<AIRecommendationResponseDto> RecommendServicesAsync(string message)
    {
        if (string.IsNullOrWhiteSpace(message))
        {
            return new AIRecommendationResponseDto
            {
                Message = "Please tell me what service you are looking for."
            };
        }

        // Step 1: Detect category
        string? category = DetectCategory(message);

        if (category == null)
        {
            return new AIRecommendationResponseDto
            {
                Message = "Sorry, I couldn't identify the type of service you need."
            };
        }

        // Step 2: Get services ONLY from that category
        var services = await _context.Service
            .Where(s => s.IsActive && s.Category == category)
            .Select(s => new AIRecommendationDto
            {
                Id = s.Id,
                Title = s.Title,
                Description = s.Description,
                Price = s.Price,

                AverageRating = _context.Reviews
                    .Where(r => r.ServiceId == s.Id)
                    .Average(r => (double?)r.Rating) ?? 0,

                ReviewCount = _context.Reviews
                    .Count(r => r.ServiceId == s.Id),

                BookingCount = _context.Booking
                    .Count(b => b.ServiceId == s.Id)
            })
            .ToListAsync();

        if (!services.Any())
        {
            return new AIRecommendationResponseDto
            {
                Category = category,
                Message = $"I couldn't find any active services in {category}."
            };
        }

        // Step 3: Rank services
        var maxBookings = services.Max(s => s.BookingCount);
        var maxReviews = services.Max(s => s.ReviewCount);

        foreach (var service in services)
        {
            // Rating score out of 100
            double ratingScore =
                (service.AverageRating / 5.0) * 100;

            // Booking popularity score out of 100
            double bookingScore = maxBookings > 0
                ? ((double)service.BookingCount / maxBookings) * 100
                : 0;

            // Review popularity score out of 100
            double reviewScore = maxReviews > 0
                ? ((double)service.ReviewCount / maxReviews) * 100
                : 0;

            // Final weighted score
            service.RecommendationScore =
                (ratingScore * 0.50) +
                (bookingScore * 0.30) +
                (reviewScore * 0.20);

            service.RecommendationScore =
                Math.Round(service.RecommendationScore, 2);
        }

        var topServices = services
            .OrderByDescending(s => s.RecommendationScore)
            .Take(3)
            .ToList();

        // Step 4: Create response
        return new AIRecommendationResponseDto
        {
            Category = category,
            Message = $"Here are the top services in {category}:",
            Services = topServices
        };
    }

    private string? DetectCategory(string message)
    {
        var text = message.ToLower();

        // AC Services
        if (text.Contains("ac") ||
            text.Contains("air conditioner") ||
            text.Contains("air conditioning") ||
            text.Contains("cooling"))
        {
            return "AC Services";
        }

        // Plumbing
        if (text.Contains("plumbing") ||
            text.Contains("plumber") ||
            text.Contains("pipe") ||
            text.Contains("leak") ||
            text.Contains("tap") ||
            text.Contains("sink"))
        {
            return "Plumbing";
        }

        // Electrical
        if (text.Contains("electrician") ||
            text.Contains("electrical") ||
            text.Contains("wiring") ||
            text.Contains("switch") ||
            text.Contains("fan"))
        {
            return "Electrical";
        }

        // Cleaning
        if (text.Contains("cleaning") ||
            text.Contains("clean") ||
            text.Contains("house cleaning") ||
            text.Contains("home cleaning") ||
            text.Contains("bathroom cleaning") ||
            text.Contains("sofa cleaning"))
        {
            return "Cleaning";
        }

        // Painting
        if (text.Contains("painting") ||
            text.Contains("paint") ||
            text.Contains("wall painting") ||
            text.Contains("wood polishing"))
        {
            return "Painting";
        }

        // Carpenter
        if (text.Contains("carpenter") ||
            text.Contains("furniture") ||
            text.Contains("cupboard") ||
            text.Contains("door repair") ||
            text.Contains("wood"))
        {
            return "Carpenter";
        }

        // Appliances
        if (text.Contains("washing machine") ||
            text.Contains("refrigerator") ||
            text.Contains("fridge") ||
            text.Contains("appliance"))
        {
            return "Appliances";
        }

        return null;
    }
}