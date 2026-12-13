import re

with open('src/_includes/layout.njk', 'r', encoding='utf-8') as f:
    content = f.read()

# Remove the Microsoft Clarity block
# It starts with {# Microsoft Clarity Tracking Code #} and ends with </script>
content = re.sub(r'\{# Microsoft Clarity Tracking Code #\}.*?</script>', '', content, flags=re.DOTALL)

with open('src/_includes/layout.njk', 'w', encoding='utf-8') as f:
    f.write(content)

print("Clarity code removed successfully.")
