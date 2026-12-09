# Contributing to Valorant Shop Checker

Thank you for your interest in contributing! Here's how you can help:

## 🐛 Reporting Bugs

Found a bug? Please open an issue with:
- Clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)
- Your browser/OS info

## 🚀 Suggesting Features

Have a great idea? Open an issue with:
- Clear description of the feature
- Why you think it's useful
- How it should work
- Example use cases

## 💻 Making Code Changes

### Setup Development Environment

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/valorant-shop-checker.git
cd valorant-shop-checker

# Create a virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the app
python -m uvicorn main:app --reload
```

### Making Changes

1. Create a branch for your feature: `git checkout -b feature/my-feature`
2. Make your changes
3. Test locally at `http://localhost:8000`
4. Commit with a clear message: `git commit -m "Add my feature"`
5. Push to your fork: `git push origin feature/my-feature`
6. Open a Pull Request

### Code Style

- Python: Follow PEP 8
- JavaScript: Use clear, descriptive variable names
- CSS: Keep it organized and responsive
- Always test on mobile before submitting

## 📝 Pull Request Process

1. Update README.md if adding features
2. Test thoroughly (desktop and mobile)
3. Keep commits clean and atomic
4. Write clear PR description explaining changes
5. Wait for review and address feedback

## 🎯 Areas to Contribute

- **Bug fixes** - Find and fix issues
- **Performance** - Optimize code and load times
- **Features** - Add new shop checker features
- **Documentation** - Improve guides and comments
- **Testing** - Write tests for functionality
- **UI/UX** - Improve design and usability

## 📚 Project Structure

```
valorant-shop-checker/
├── main.py              # Backend (FastAPI)
├── static/
│   ├── index.html      # Frontend HTML
│   ├── app.js          # JavaScript logic
│   └── style.css       # Styling
├── requirements.txt    # Python packages
└── README.md          # Main documentation
```

## ✅ Checklist Before Submitting PR

- [ ] Code follows project style
- [ ] Changes work locally
- [ ] Tested on desktop and mobile
- [ ] No console errors
- [ ] Updated relevant documentation
- [ ] Commit messages are clear

## ❓ Questions?

- Check existing issues and PRs
- Review the deployment guide
- Look at the code comments
- Open a discussion issue

## 📜 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Happy coding! 🎮
