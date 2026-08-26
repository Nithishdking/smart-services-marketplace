namespace SmartService.Domain.Entities
{
    public class Document
    {
        public int Id { get; set; }

        public string FileName { get; set; } = string.Empty;

        public string DocumentType { get; set; } = string.Empty;

        public string Version { get; set; } = string.Empty;

        public string Status { get; set; } = "Active";

        public DateTime UploadedAt { get; set; } = DateTime.UtcNow;

        public int ChunkCount { get; set; }
    }
}