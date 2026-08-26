using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using SmartService.Application.DTOs;

namespace SmartService.Application.Interfaces
{
    public interface ISemanticSearchService
    {
        Task<List<SemanticSearchResultDto>> SearchAsync(
    string question,
    string documentType,
    int topK = 3);
    }
}
