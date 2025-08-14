const { DataSource } = require('typeorm');
const { Organization, User, Task } = require('./entities.js');
const bcrypt = require('bcryptjs');
const path = require('path');

async function go() {
  const ds = new DataSource({
    type: 'sqlite',
    database: process.env.DB_PATH || path.join(process.cwd(), 'apps', 'api', 'data.sqlite'),
    entities: [Organization, User, Task],
    synchronize: true
  });
  await ds.initialize();

  const orgRepo = ds.getRepository(Organization);
  const userRepo = ds.getRepository(User);
  const taskRepo = ds.getRepository(Task);

  const acme = await orgRepo.save(orgRepo.create({ name: 'Acme Inc' }));
  const beta = await orgRepo.save(orgRepo.create({ name: 'Beta LLC', parentId: acme.id }));

  const owner = await userRepo.save(userRepo.create({
    email: 'owner@acme.com',
    passwordHash: await bcrypt.hash('owner123', 10),
    role: 'Owner',
    orgId: acme.id
  }));

  const admin = await userRepo.save(userRepo.create({
    email: 'admin@acme.com',
    passwordHash: await bcrypt.hash('admin123', 10),
    role: 'Admin',
    orgId: acme.id
  }));

  const viewer = await userRepo.save(userRepo.create({
    email: 'viewer@acme.com',
    passwordHash: await bcrypt.hash('viewer123', 10),
    role: 'Viewer',
    orgId: acme.id
  }));

  const betaAdmin = await userRepo.save(userRepo.create({
    email: 'admin@beta.com',
    passwordHash: await bcrypt.hash('admin123', 10),
    role: 'Admin',
    orgId: beta.id
  }));

  await taskRepo.save(taskRepo.create({
    title: 'Initial Task',
    description: 'Seeded task for Acme',
    category: 'Work',
    status: 'todo',
    ownerId: owner.id,
    orgId: acme.id
  }));

  console.log('✅ Seed complete');
  await ds.destroy();
}

go().catch(e => { console.error(e); process.exit(1); });
