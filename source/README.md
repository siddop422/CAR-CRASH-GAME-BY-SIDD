# Source archive

The original application source is stored as a compact gzip tar archive split into ordered Base64 chunks (`chunk-00.b64` through `chunk-07.b64`). The GitHub Actions workflow joins and extracts these chunks before building. This avoids committing bulky temporary media and keeps the source payload small.
