using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartService.Domain.Entities
{
    public class DocumentChunk
    {
        public int Id { get; set; }

        public int DocumentId { get; set; }

        public string Section { get; set; } = string.Empty;

        public string Content { get; set; } = string.Empty;

        public int ChunkOrder { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
    
}
