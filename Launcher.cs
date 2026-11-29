using System;
using System.Diagnostics;
using System.IO;
using System.IO.Compression;
using System.Reflection;
using System.Windows.Forms;

[assembly: AssemblyTitle("CAR CRASH GAME by SIDD")]
[assembly: AssemblyDescription("Offline 3D car crash simulator launcher")]
[assembly: AssemblyCompany("SIDD")]
[assembly: AssemblyProduct("CAR CRASH GAME")]
[assembly: AssemblyVersion("1.0.0.0")]
[assembly: AssemblyFileVersion("1.0.0.0")]

internal static class Program
{
    [STAThread]
    private static void Main()
    {
        try
        {
            string folder = Path.Combine(
                Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                "SIDD", "CAR-CRASH-GAME", "1.0.0");
            Directory.CreateDirectory(folder);

            string htmlPath = Path.Combine(folder, "index.html");
            using (Stream compressed = Assembly.GetExecutingAssembly()
                .GetManifestResourceStream("CarCrashGame.game.gz"))
            {
                if (compressed == null)
                    throw new InvalidOperationException("The embedded game data is missing.");

                using (GZipStream gzip = new GZipStream(compressed, CompressionMode.Decompress))
                using (FileStream target = new FileStream(htmlPath, FileMode.Create, FileAccess.Write, FileShare.Read))
                {
                    gzip.CopyTo(target);
                }
            }

            Process.Start(new ProcessStartInfo
            {
                FileName = htmlPath,
                UseShellExecute = true
            });
        }
        catch (Exception ex)
        {
            MessageBox.Show(
                "CAR CRASH GAME could not be started.\r\n\r\n" + ex.Message,
                "CAR CRASH GAME",
                MessageBoxButtons.OK,
                MessageBoxIcon.Error);
        }
    }
}
