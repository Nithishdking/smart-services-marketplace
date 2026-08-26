using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Pgvector;
using SmartService.Application.DTOs;
using SmartService.Application.Interfaces;
using SmartService.Infrastructure.Data;

namespace SmartService.Infrastructure.AI
{
    public class SemanticSearchService : ISemanticSearchService
    {
        private readonly ChatbotDbContext _context;
        private readonly IEmbeddingService _embeddingService;

        public SemanticSearchService(
            ChatbotDbContext context,
            IEmbeddingService embeddingService)
        {
            _context = context;
            _embeddingService = embeddingService;
        }

        public async Task<List<SemanticSearchResultDto>> SearchAsync(
     string question,
     string documentType,
     int topK = 3)
        {
            if (string.IsNullOrWhiteSpace(question))
            {
                return new List<SemanticSearchResultDto>();
            }

            if (string.IsNullOrWhiteSpace(documentType))
            {
                return new List<SemanticSearchResultDto>();
            }

            var embedding =
                await _embeddingService.GenerateEmbeddingAsync(question);

            var questionVector = new Vector(embedding);

            var results = await _context.Set<SemanticSearchRow>()
                .FromSqlInterpolated($@"
            SELECT
                dc.""Id"",
                dc.""Section"",
                dc.""Content"",
                1 - (dc.""Embedding"" <=> {questionVector}) AS ""Similarity""
            FROM ""DocumentChunks"" dc
            INNER JOIN ""Documents"" d
                ON dc.""DocumentId"" = d.""Id""
            WHERE d.""DocumentType"" = {documentType}
            ORDER BY dc.""Embedding"" <=> {questionVector}
            LIMIT {topK}
        ")
                .ToListAsync();

            return results
                .Select(x => new SemanticSearchResultDto
                {
                    Id = x.Id,
                    Section = x.Section,
                    Content = x.Content,
                    Similarity = Math.Round(x.Similarity, 2)
                })
                .ToList();
        }
    }
}
