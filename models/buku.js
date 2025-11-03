module.exports = (sequelize, DataTypes) => {
  const buku = sequelize.define('buku', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    judul: {
      type: DataTypes.STRING,
      allowNull: false
    },
    pengarang: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    tahun_terbit: {
      type: DataTypes.STRING,
      allowNull: false
    },
    bidang: {
      type: DataTypes.STRING,
      allowNull: false
    }
  }, {
    tableName: 'buku',
    timestamps: true
  });

  return buku;
};
