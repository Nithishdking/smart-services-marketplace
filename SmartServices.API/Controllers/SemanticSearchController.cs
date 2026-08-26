using Microsoft.AspNetCore.Mvc;
using SmartService.Application.DTOs;
using SmartService.Application.Interfaces;

namespace SmartServices.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SemanticSearchController : ControllerBase
    {
        private readonly ISemanticSearchService _semanticSearchService;

        public SemanticSearchController(
            ISemanticSearchService semanticSearchService)
        {
            _semanticSearchService = semanticSearchService;
        }

        [HttpGet("search")]
        public async Task<IActionResult> Search(
            [FromQuery] string question,
            [FromQuery] string documentType = "Guest",
            [FromQuery] int topK = 3)
        {
            if (string.IsNullOrWhiteSpace(question))
            {
                return BadRequest("Question is required.");
            }

            var results =
                await _semanticSearchService.SearchAsync(
                    question,
                    documentType,
                    topK);

            return Ok(results);
        }
    }
}