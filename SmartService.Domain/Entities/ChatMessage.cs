using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SmartService.Domain.Entities
{
    public class ChatMessage
    {
        public int Id { get; set; }

        public int ChatSessionId { get; set; }

        public int? UserId { get; set; }

        public string MessageType { get; set; } = string.Empty;

        public string MessageText { get; set; } = string.Empty;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public int? DocumentChunkId { get; set; }
    }
}
