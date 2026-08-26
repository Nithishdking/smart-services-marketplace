using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartService.Application.DTOs
{
    public class SemanticSearchResultDto
    {
        public int Id { get; set; }

        public string DocumentType { get; set; } = "Guest";

        public string Section { get; set; } = string.Empty;

        public string Content { get; set; } = string.Empty;

        public double Similarity { get; set; }
    }
}
