function renderProjects(projects) {
  return projects.map(p => `${p.name} - $${p.amount}`).join("\n");
}

const sampleProjects = [
  { name: "Health Initiative", amount: 50000 },
  { name: "Education Fund", amount: 30000 }
];

console.log(renderProjects(sampleProjects));