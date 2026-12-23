# SeedKit

A toolkit for importing and deleting database data using Mongoose.

## Features

- Import multiple documents from a JSON file.
- Delete all documents from a specified Mongoose model.
- Simple command-line operations.
- Environment-based database configuration.

## Requirements

- [Node.js](https://nodejs.org/)
- [MongoDB](https://www.mongodb.com/)
- Basic knowledge of [Mongoose](https://mongoosejs.com/)

## Installation

Clone the repository:

```bash
git clone https://github.com/robiulhussainroni/seedkit.git
```

Navigate to the project directory:

```bash
cd seedkit
```

Install dependencies:

```bash
npm install
```

## Configuration

Create a `.env` file in the root directory.

Add your MongoDB connection URL and database password:

```env
DATABASE=YOUR_DATABASE_URL
DATABASE_PASSWORD=YOUR_DATABASE_PASSWORD
```

You can use `.env.example` as a reference.

## Usage

### Import Data

To import data from the configured JSON file into your MongoDB collection:

```bash
node index.js --import
```

### Delete Data

To delete all documents from the configured Mongoose model's collection:

```bash
node index.js --delete
```

**Warning:** The delete operation removes all documents from the target collection. Make sure you're connected to the correct database before executing it.

## Project Structure

```text
seedkit/
├── sample/
│   ├── test-model.js
│   └── data/
│       └── sample-data.json
├── index.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Customization

You can customize the tool by modifying:

- `sample/test-model.js` – Your Mongoose schema and model.
- `sample/data/sample-data.json` – The JSON data to import.
- `.env` – Your database connection configuration.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
