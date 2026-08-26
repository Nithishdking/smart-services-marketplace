using System;
using System.Collections.Generic;
using System.Linq;
using System.Numerics;
using System.Text;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Pgvector;
using Pgvector.EntityFrameworkCore;
using SmartService.Domain.Entities;
using SmartService.Infrastructure.AI;

namespace SmartService.Infrastructure.Data
{
    public class ChatbotDbContext : DbContext
    {
        public ChatbotDbContext(DbContextOptions<ChatbotDbContext> options) : base(options)
        {
        }

        public DbSet<ChatSession> ChatSessions { get; set; }

        public DbSet<ChatMessage> ChatMessages { get; set; }

        public DbSet<Document> Documents { get; set; }

        public DbSet<DocumentChunk> DocumentChunks { get; set; }

        protected override void OnConfiguring(
    DbContextOptionsBuilder optionsBuilder)
        {
            optionsBuilder.UseNpgsql(
                npgsqlOptions =>
                {
                    npgsqlOptions.UseVector();
                });
        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<ChatSession>()
                .ToTable("ChatSessions");

            modelBuilder.Entity<ChatMessage>()
                .ToTable("ChatMessages");

            modelBuilder.Entity<Document>()
                .ToTable("Documents");

            modelBuilder.Entity<DocumentChunk>()
                .ToTable("DocumentChunks");

            modelBuilder.Entity<DocumentChunk>()
                .Property<Pgvector.Vector>("Embedding")
                .HasColumnType("vector(384)");

            modelBuilder.Entity<SemanticSearchRow>()
                .HasNoKey()
                .ToView(null);
        }
    }

}
