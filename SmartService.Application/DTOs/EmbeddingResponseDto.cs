using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartService.Application.DTOs
{
    public class EmbeddingResponseDto
    {
        public int Dimensions { get; set; }

        public float[] Embedding { get; set; } = Array.Empty<float>();
    }
}
