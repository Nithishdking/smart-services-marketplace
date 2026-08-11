using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Security.Cryptography;
using System.Text;
using BCrypt.Net;

namespace SmartService.Application.Services
{
    public static class HashPassword
    {
        public static string Hash(string password)
        {
            return BCrypt.Net.BCrypt.HashPassword(password);
        }

        public static bool Verify(
            string password,
            string hashedPassword)
        {
            return BCrypt.Net.BCrypt.Verify(
                password,
                hashedPassword
            );
        }

    }
}
