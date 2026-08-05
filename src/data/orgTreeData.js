export function createPerson(id, name, email, preset) {
  return { id, name, email, preset, active: true };
}

export function createDept(id, title, mudurPeople, personelPeople) {
  return {
    id,
    title,
    children: [
      { id: `${id}-mudur`, title: 'Müdür', people: mudurPeople || [] },
      { id: `${id}-personel`, title: 'Personeller', people: personelPeople || [] },
    ],
  };
}

export const orgTreeData = {
  id: 'rektor',
  title: 'Rektör',
  people: [createPerson('p-rektor', 'Prof. Dr. Ahmet Yılmaz', 'ahmet.yilmaz@uni.edu.tr', 'full')],
  children: [
    {
      id: 'rektor-yardimcilari',
      title: 'Rektör Yardımcıları',
      people: [
        createPerson('p-ry1', 'Prof. Dr. Mehmet Aydın', 'mehmet.aydin@uni.edu.tr', 'full'),
        createPerson('p-ry2', 'Prof. Dr. Ayşe Demir', 'ayse.demir@uni.edu.tr', 'full'),
        createPerson('p-ry3', 'Prof. Dr. Can Öztürk', 'can.ozturk@uni.edu.tr', 'full'),
      ],
    },
    {
      id: 'genel-sekreter',
      title: 'Genel Sekreter',
      people: [createPerson('p-gs', 'Dr. Fatma Çelik', 'fatma.celik@uni.edu.tr', 'full')],
      children: [
        {
          id: 'gs-yardimcisi',
          title: 'Genel Sekreter Yardımcısı',
          people: [
            createPerson('p-gsy1', 'Murat Caner', 'murat.caner@uni.edu.tr', 'default'),
            createPerson('p-gsy2', 'Zeynep Arslan', 'zeynep.arslan@uni.edu.tr', 'default'),
          ],
          children: [
            createDept(
              'ogrenci-isleri',
              'Öğrenci İşleri Daire Başkanlığı',
              [createPerson('p-oi-m', 'Prof. Dr. Elif Kaya', 'elif.kaya@uni.edu.tr', 'default')],
              [
                createPerson('p-oi-1', 'Selin Aksoy', 'selin.aksoy@uni.edu.tr', 'read'),
                createPerson('p-oi-2', 'Burak Yıldız', 'burak.yildiz@uni.edu.tr', 'read'),
              ],
            ),
            createDept(
              'personel-db',
              'Personel Daire Başkanlığı',
              [createPerson('p-pdb-m', 'Hasan Korkmaz', 'hasan.korkmaz@uni.edu.tr', 'default')],
              [createPerson('p-pdb-1', 'Emine Şahin', 'emine.sahin@uni.edu.tr', 'read')],
            ),
            createDept(
              'bilgi-islem',
              'Bilgi İşlem Daire Başkanlığı',
              [createPerson('p-bi-m', 'Ali Vural', 'ali.vural@uni.edu.tr', 'default')],
              [createPerson('p-bi-1', 'Deniz Kara', 'deniz.kara@uni.edu.tr', 'read')],
            ),
            createDept(
              'strateji',
              'Strateji Geliştirme Daire Başkanlığı',
              [createPerson('p-sg-m', 'Gülşen Acar', 'gulsen.acar@uni.edu.tr', 'default')],
              [createPerson('p-sg-1', 'Okan Erdem', 'okan.erdem@uni.edu.tr', 'read')],
            ),
            createDept(
              'idari-mali',
              'İdari ve Mali İşler Daire Başkanlığı',
              [createPerson('p-im-m', 'Serkan Polat', 'serkan.polat@uni.edu.tr', 'default')],
              [createPerson('p-im-1', 'Merve Doğan', 'merve.dogan@uni.edu.tr', 'read')],
            ),
            createDept(
              'sks',
              'Sağlık Kültür ve Spor Daire Başkanlığı',
              [createPerson('p-sks-m', 'Nilüfer Akın', 'nilufer.akin@uni.edu.tr', 'default')],
              [createPerson('p-sks-1', 'Kemal Taş', 'kemal.tas@uni.edu.tr', 'read')],
            ),
            createDept(
              'kutuphane',
              'Kütüphane ve Dokümantasyon Daire Başkanlığı',
              [createPerson('p-kut-m', 'Pınar Güneş', 'pinar.gunes@uni.edu.tr', 'default')],
              [createPerson('p-kut-1', 'Yusuf Çetin', 'yusuf.cetin@uni.edu.tr', 'read')],
            ),
            createDept(
              'yapi-isleri',
              'Yapı İşleri ve Teknik Daire Başkanlığı',
              [createPerson('p-yi-m', 'İbrahim Sönmez', 'ibrahim.sonmez@uni.edu.tr', 'default')],
              [createPerson('p-yi-1', 'Seda Uçar', 'seda.ucar@uni.edu.tr', 'read')],
            ),
          ],
        },
      ],
    },
  ],
};
