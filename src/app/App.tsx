import { categories } from '@/data/categories';
import { getToolsByCategory } from '@/data/tools';

export default function App() {
  return (
    <div>
      {categories.map((category) => (
        <section key={category.id}>
          <h2>{category.name}</h2>
          <ul>
            {getToolsByCategory(category.id).map((tool) => (
              <li key={tool.id}>{tool.name}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
