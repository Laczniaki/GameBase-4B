const { prisma } = require("./src/generated/client");

async function test() {
  try {
    const users = await prisma.uzytkownik.findMany({
      select: { id: true, email: true }
    });
    console.log('Existing users:', users);
    
    const newUser = await prisma.uzytkownik.create({
      data: {
        email: 'test@test.com',
        haslo: 'haslo123',
        rola: 'user'
      }
    });
    console.log('Created user:', newUser);
    
    const games = await prisma.gra.findMany({
      select: { id: true, tytul: true }
    });
    console.log('Existing games:', games);
    
    if (newUser && games.length > 0) {
      const rating = await prisma.ocena.create({
        data: {
          wartosc: 5,
          graId: games[0].id,
          uzytkownikId: newUser.id
        }
      });
      console.log('Created rating:', rating);
    }
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

test();