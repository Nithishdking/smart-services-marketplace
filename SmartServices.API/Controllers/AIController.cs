using Microsoft.AspNetCore.Mvc;
using SmartService.Application.AI;

namespace SmartServices.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AIController : ControllerBase
{
    private readonly IAIService _aiService;

    public AIController(IAIService aiService)
    {
        _aiService = aiService;
    }

    [HttpPost("recommend")]
    public async Task<IActionResult> Recommend(
        [FromBody] ChatRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Message))
        {
            return BadRequest("Message is required.");
        }

        var response =
            await _aiService.RecommendServicesAsync(request.Message);

        return Ok(response);
    }
}

public class ChatRequest
{
    public string Message { get; set; } = string.Empty;
}