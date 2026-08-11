using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace SmartService.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class UpdateBookingRelation : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "ServiceId1",
                table: "Booking",
                type: "int",
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_Booking_ServiceId1",
                table: "Booking",
                column: "ServiceId1");

            migrationBuilder.AddForeignKey(
                name: "FK_Booking_Service_ServiceId1",
                table: "Booking",
                column: "ServiceId1",
                principalTable: "Service",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Booking_Service_ServiceId1",
                table: "Booking");

            migrationBuilder.DropIndex(
                name: "IX_Booking_ServiceId1",
                table: "Booking");

            migrationBuilder.DropColumn(
                name: "ServiceId1",
                table: "Booking");
        }
    }
}
