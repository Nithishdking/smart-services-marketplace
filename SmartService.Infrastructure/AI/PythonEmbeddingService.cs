using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Net.Http.Json;
using SmartService.Application.DTOs;
using SmartService.Application.Interfaces;

namespace SmartService.Infrastructure.AI
{
    public class PythonEmbeddingService : IEmbeddingService
    {
        private readonly HttpClient _httpClient;

        public PythonEmbeddingService(HttpClient httpClient)
        {
            _httpClient = httpClient;
        }

        public async Task<float[]> GenerateEmbeddingAsync(string text)
        {
            var request = new
            {
                text = text
            };

            var response = await _httpClient.PostAsJsonAsync(
                "embed",
                request);

            response.EnsureSuccessStatusCode();

            var result =
                await response.Content.ReadFromJsonAsync<EmbeddingResponseDto>();

            if (result == null || result.Embedding.Length != 384)
            {
                throw new Exception(
                    "Invalid embedding returned from Python service.");
            }

            return result.Embedding;
        }
    }
}